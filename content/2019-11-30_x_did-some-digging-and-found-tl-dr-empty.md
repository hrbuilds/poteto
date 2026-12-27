---
source: x
id: 1200699239124234240
url: "https://x.com/poteto/status/1200699239124234240"
created_at: "2019-11-30T08:53:01.000Z"
type: reply
reply: true
likes: 7
band: "D"
---

did some digging and found: https://t.co/8SuSrT6mOP

tl;dr empty array literals internally create an "evolving array type". when performing an operation like `x.push(v)`, `x.unshift(v)` or `x[n] = v`, it tracks types that have been seen until finalized

https://t.co/67VeF8Ty14
