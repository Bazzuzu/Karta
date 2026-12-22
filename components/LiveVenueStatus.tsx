"use client";

import { useEffect, useState } from "react";
import type { DayOfWeek, TimeSlot, Venue, VenueOpenStatus } from "@/lib/types";

const MADRID_TZ = "Europe/Madrid";
const DAY_ORDER: DayOfWeek[] = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];
const WEEKDAY_MAP: Record<string, DayOfWeek> = {
  Mon: "mon",
  Tue: "tue",
  Wed: "wed",
  Thu: "thu",
  Fri: "fri",
  Sat: "sat",
  Sun: "sun",
};
const DAY_LABELS_RU: Record<DayOfWeek, string> = {
  mon: "понедельник",
  tue: "вторник",
  wed: "среда",
  thu: "четверг",
  fri: "пятница",
  sat: "суббота",
  sun: "воскресенье",
};

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

function isInsideSlot(nowMin: number, slot: TimeSlot): boolean {
  const s = toMinutes(slot.start);
  const e = slot.end === "00:00" ? 1440 : toMinutes(slot.end);
  return e >= s ? nowMin >= s && nowMin < e : nowMin >= s || nowMin < e;
}

function computeClientStatus(schedule: Venue["schedule"], now: Date): {
  status: VenueOpenStatus;
  displayTime: string;
} {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: MADRID_TZ,
      weekday: "short",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    })
      .formatToParts(now)
      .map((p) => [p.type, p.value]),
  );
  const hour = parts.hour === "24" ? 0 : Number(parts.hour);
  const minute = Number(parts.minute);
  const day = WEEKDAY_MAP[parts.weekday] ?? "mon";
  const minutes = hour * 60 + minute;
  const hhmm = `${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
  const displayTime = `${parts.day}.${parts.month}.${parts.year}, ${hhmm} (Europe/Madrid)`;

  const todaySlots = schedule.weekly[day] ?? [];
  const allEmpty = DAY_ORDER.every((d) => (schedule.weekly[d] ?? []).length === 0);
  if (allEmpty) {
    return {
      status: {
        state: "unknown",
        label: "Часы работы не подтверждены",
        detail: schedule.holiday_notes ?? "Уточните график у ресторана.",
      },
      displayTime,
    };
  }

  if (todaySlots.length === 0) {
    const idx = DAY_ORDER.indexOf(day);
    for (let offset = 1; offset <= 7; offset++) {
      const nextDay = DAY_ORDER[(idx + offset) % 7];
      const nextSlots = schedule.weekly[nextDay] ?? [];
      if (nextSlots.length > 0) {
        return {
          status: {
            state: "closed_today",
            label: "Сегодня выходной",
            detail: `Откроется: ${DAY_LABELS_RU[nextDay]}, ${nextSlots[0].start}`,
          },
          displayTime,
        };
      }
    }
    return { status: { state: "closed_today", label: "Сегодня закрыто", detail: "" }, displayTime };
  }

  for (const slot of todaySlots) {
    if (isInsideSlot(minutes, slot)) {
      return {
        status: {
          state: "open",
          label: "Сейчас открыто",
          detail: `${slot.label ? `${slot.label}: ` : ""}${slot.start}–${slot.end}`,
        },
        displayTime,
      };
    }
  }

  const sorted = [...todaySlots].sort((a, b) => toMinutes(a.start) - toMinutes(b.start));
  const nextSlot = sorted.find((s) => toMinutes(s.start) > minutes);
  const prevSlot = [...sorted].reverse().find((s) => toMinutes(s.end) <= minutes);
  if (nextSlot && prevSlot) {
    return {
      status: {
        state: "siesta",
        label: "Перерыв (сиеста)",
        detail: `Откроется в ${nextSlot.start}${nextSlot.label ? ` (${nextSlot.label.toLowerCase()})` : ""}`,
      },
      displayTime,
    };
  }
  if (nextSlot) {
    return {
      status: {
        state: "closed_now",
        label: "Ещё закрыто",
        detail: `Откроется сегодня в ${nextSlot.start}`,
      },
      displayTime,
    };
  }
  const idx = DAY_ORDER.indexOf(day);
  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = DAY_ORDER[(idx + offset) % 7];
    const nextSlots = schedule.weekly[nextDay] ?? [];
    if (nextSlots.length > 0) {
      return {
        status: {
          state: "closed_now",
          label: "Уже закрыто",
          detail: `Откроется: ${DAY_LABELS_RU[nextDay]}, ${nextSlots[0].start}`,
        },
        displayTime,
      };
    }
  }
  return { status: { state: "closed_now", label: "Сейчас закрыто", detail: "" }, displayTime };
}

export default function LiveVenueStatus({
  schedule,
  initialStatus,
  initialDisplayTime,
}: {
  schedule: Venue["schedule"];
  initialStatus: VenueOpenStatus;
  initialDisplayTime: string;
}) {
  const [live, setLive] = useState<{ status: VenueOpenStatus; displayTime: string }>({
    status: initialStatus,
    displayTime: initialDisplayTime,
  });

  useEffect(() => {
    setLive(computeClientStatus(schedule, new Date()));
  }, [schedule]);

  const statusClass =
    live.status.state === "open"
      ? "badge-open"
      : live.status.state === "siesta"
        ? "badge-warn"
        : live.status.state === "unknown"
          ? "badge-allergen-unknown"
          : "badge-closed";
  const statusIcon =
    live.status.state === "open"
      ? "●"
      : live.status.state === "siesta"
        ? "◔"
        : live.status.state === "unknown"
          ? "?"
          : "✕";

  return (
    <div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span
          className={`${statusClass} inline-flex items-center gap-1.5 rounded-chip px-3 py-1 text-sm font-bold`}
        >
          <span aria-hidden="true">{statusIcon}</span>
          <span>{live.status.label}</span>
        </span>
        {live.status.detail && (
          <span className="text-sm text-text-muted">{live.status.detail}</span>
        )}
      </div>
      <p className="mt-1.5 text-xs text-text-muted">
        Время заведения: {live.displayTime}
      </p>
    </div>
  );
}
