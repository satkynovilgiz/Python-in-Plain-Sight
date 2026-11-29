export const projectConnections = [
  {
    lesson: 'collections', project: 'attendance', anchor: 'meeting-key',
    en: { title: 'Keep one signup per meeting', explanation: 'The set remembers (email, meeting) pairs. One email can form two distinct keys when the meeting dates differ.' },
    ru: { title: 'Одна запись на встречу', explanation: 'Множество хранит пары (email, meeting). У одного адреса могут быть два разных ключа, если даты встреч отличаются.' },
    code: `key = email, meeting
reason = next((f"missing {field}" for field, value in zip(FIELDS, (name, email, meeting)) if not value), None)
if reason is None and key in seen:
    reason = "duplicate signup for this meeting"
if reason:
    if rejections is not None:
        rejections.append({"row": number, "original": row, "reason": reason})
    continue
seen.add(key)`,
  },
  {
    lesson: 'validation', project: 'validation', anchor: 'rejected-row',
    en: { title: 'Capture an invalid inventory row', explanation: 'When validation raises ValueError, the handler records the line number, original row, and reason. The loop then reads the next line.' },
    ru: { title: 'Сохраните отклонённую запись', explanation: 'Если проверка вызывает ValueError, обработчик записывает номер строки, исходный текст и причину. Затем цикл читает следующую строку.' },
    code: `try:
    record = validate(line)
except ValueError as error:
    item = {"line": number, "raw": line.rstrip("\\n"), "reason": str(error)}
    rejected.write(json.dumps(item) + "\\n")
    bad += 1`,
  },
];
