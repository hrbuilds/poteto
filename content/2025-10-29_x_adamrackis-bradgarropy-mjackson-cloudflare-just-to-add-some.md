---
source: x
id: 1983557150254535130
url: "https://x.com/poteto/status/1983557150254535130"
created_at: "2025-10-29T15:30:51.000Z"
type: reply
reply: true
likes: 2
band: "B"
---

@AdamRackis @bradgarropy @mjackson @Cloudflare just to add some nuance, the compiler doesn’t create new infinite loops but can exacerbate rules of react violations it can’t statically detect (because JS). 

for example, if your useEffect depends on some load-bearing manual memo, you can easily infinite loop yourself if
