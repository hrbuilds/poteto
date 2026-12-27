---
source: x
id: 1983678216817799445
url: "https://x.com/poteto/status/1983678216817799445"
created_at: "2025-10-29T23:31:56.000Z"
type: reply
reply: true
likes: 17
band: "B"
---

@mjackson the compiler only removes useMemo/useCallback if the deps we infer match the ones that you wrote, since the compiler applies its own form of memoization. if it doesn't match, we use your manual memos as hints. no other hooks get removed! https://t.co/0ZPGFndk58
