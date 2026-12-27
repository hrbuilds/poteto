---
source: x
id: 1983700200456908893
url: "https://x.com/poteto/status/1983700200456908893"
created_at: "2025-10-30T00:59:17.000Z"
type: reply
reply: true
likes: 7
band: "B"
---

@mjackson yeah pre-existing useMemo/useCallbacks can usually be removed, but we have seen some rare cases where people rely on memoization for "correctness". eg a useEffect might depend on something being memo'd so it doesn't overfire. in those cases we now recommend in our docs to just
