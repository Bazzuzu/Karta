# ADR-0008: Протокол Object-Grounded Chat — структурированный JSON (`reply` + `referenced_ids`)

- **Статус:** Superseded by [ADR-0011](0011-external-ai-handoff-and-gh-pages.md) *(встроенный серверный чат заменён на передачу контекста во внешний ChatGPT / Claude / Gemini гостя)*
- **Дата:** 2026-12-22
- **Затронуто:** [context.md](../../context.md) (разделы 2, 4, 6), [prompts/guest_system.md](../../prompts/guest_system.md), будущий API route чата (`app/api/chat/`)

## Контекст
В Object-Grounded Chat модель должна возвращать ссылки на конкретные блюда и комбо (`MenuItem` / `MenuOffer`), чтобы UI рендерил интерактивные карточки с реальной ценой и `dish_number` из JSON, а не доверял тексту LLM. Нужен простой, устойчивый к ошибкам и легко проверяемый в тестах формат.

## Решение
Гостевой API route вызывает Gemini Flash в режиме **structured output** (`responseMimeType: "application/json"` + схема `zod`/JSON Schema) и ожидает объект:
```json
{
  "reply": "Короткий ответ гостю (plain text без выдуманных цен/номеров).",
  "referenced_ids": ["yaho_42", "yaho_menu_del_dia"]
}
```
1. Бэкенд дополнительно фильтрует `referenced_ids` по реальным `id` из `base_context.json` (несуществующие ID отбрасываются и логируются).
2. UI рендерит текст `reply`, а под ним (или рядом) — интерактивные карточки для каждого валидного ID из `referenced_ids` с ценой (с учётом активных `Override`) и `dish_number` напрямую из JSON.

## Рассмотренные альтернативы
- **Инлайн-маркеры `[[item:yaho_42]]` в свободном тексте:** отклонено — хрупкий парсинг, сложнее гарантировать валидность в evals и аккуратно очищать текст для скринридеров (a11y, [ADR-0007](0007-accessibility-standards.md)).

## Последствия
- Простая проверка в `evals/yaho_cases.json`: достаточно проверять массив `referenced_ids` и отсутствие запрещённых утверждений в `reply`.
- Чистый текст ответа для скринридеров (`aria-live="polite"`), без технического мусора.
