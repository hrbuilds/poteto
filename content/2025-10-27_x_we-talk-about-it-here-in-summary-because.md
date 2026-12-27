---
source: x
id: 1982957227905274150
url: "https://x.com/poteto/status/1982957227905274150"
created_at: "2025-10-27T23:46:59.000Z"
type: reply
reply: true
likes: 1
band: "B"
---

we talk about it here: https://t.co/kYOLtv7djx

in summary, because 1. JS is untyped and the compiler doesn't currently use type information, and 2. the compiler only makes local optimizations in a component without any knowledge of other components/hooks, it is rare but possible for the compiler to optimize something incorrectly. in that case, you can try adding "use no memo" to temporarily opt-out that component/hook from being compiled.
