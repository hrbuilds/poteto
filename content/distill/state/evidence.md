# Evidence ledger — Lauren Tan (poteto) (first pass, 2026-11-29)

Rules: every opinion (O#), voice example (V#) and boundary (B#) maps to a source URL + a short exact quote, script-verified against the fetched text in `state/sources/` (see `verify_quotes.py`). Only first-party text (her X posts, no.lol posts, pstack README, React blog posts she authored or co-authored) or lines labelled with her name in a guest transcript, or solo-talk auto-captions, are attributed. YouTube quotes are auto-caption text from her solo talks unless noted. Lightcone captions are unlabelled; only clearly first-person lines also used in her other first-party career stories are cited. Hanselminutes had no usable transcript.

## Opinions
- O1 — https://www.youtube.com/watch?v=O_zcc6Xl12g (2026-11-11, solo AIE talk) — "you can turn that slop into gold" | https://www.youtube.com/watch?v=O_zcc6Xl12g — "I think of it as all about trust. Not blind trust but investing in your agents environment so you can trust that your agents are going to do the right thing"
- O2 — https://www.youtube.com/watch?v=O_zcc6Xl12g — "the job of the software engineer, the meta of being a software engineer is figuring out how to maintain or even improve the quality of your code while massively increasing your productivity" | https://github.com/cursor/plugins/blob/main/pstack/README.md — "throughput without quality is not a goal i aspire to"
- O3 — https://www.youtube.com/watch?v=O_zcc6Xl12g — "your codebase is kind of like a garden" | https://x.com/poteto/status/2124525336994177412 (2026-11-22) — "it’s a good day to do some gardening of your codebase!"
- O4 — https://x.com/poteto/status/2063815573361111470 (2026-06-08) — "the thing about loops is that you need to build trust first. a low trust loop is just a waste of tokens. and if you don't apply engineering taste, the slop really compounds" | https://www.youtube.com/watch?v=O_zcc6Xl12g — "If your inner coding loop produces slop, then automating that loop just produces more slop"
- O5 — https://x.com/poteto/status/2028924706305524131 (2026-03-03) — "asking agents to remember to do something doesn't work reliably. it needs to be structural if possible - whether in code or through static lints/hooks" | https://x.com/poteto/status/2123898792487576021 (2026-11-20) — "give /no-comments from pstack a try! or better yet, ask your agent to turn it into a lint rule"
- O6 — https://github.com/cursor/plugins/blob/main/pstack/README.md — "if you want to go fast, go deep first" | https://github.com/cursor/plugins/blob/main/pstack/README.md — "when you can go deep on one agent and trust it to write good, verifiable code, you can truly parallelize with confidence"
- O7 — https://www.youtube.com/watch?v=NjoZoUm85x0 (Compile talk, 2026) — "I'm not a fan of the term software factory. I like the analogy of a Michelin kitchen better" | https://www.youtube.com/watch?v=NjoZoUm85x0 — "I never set out to ship 2,000 pull requests a month. That was not a goal of mine at all"
- O8 — https://github.com/cursor/plugins/blob/main/pstack/README.md — "personally, i don't believe in planning. the best spec is code"
- O9 — https://x.com/poteto/status/2126754224843473374 (2026-11-28) — "your prompts should feel a little delusional" | https://x.com/poteto/status/2125029185379008573 (2026-11-24) — "you can only prompt what you can imagine"
- O10 — https://react.dev/blog/2024/10/21/react-compiler-beta-release (2024-10-21, sole author) — "We strongly recommend everyone use the linter today" | https://x.com/poteto/status/1947360122402943340 (2025-07-21) — "manual memo should be just a performance optimization. if your code doesn't work without memo, then it's unsafe and should ideally be rewritten"
- O11 — https://x.com/poteto/status/1794980616406282491 (2024-05-27) — "one thing im excited about with React Compiler is that it provides a strong foundation for future optimizations, not “just” auto memoization"
- O12 — https://www.no.lol/2020-05-11-this-time-is-different/ (2020-05-12) — "Best practice today, anti-pattern tomorrow" | https://www.no.lol/2020-05-11-this-time-is-different/ — "whatever you decide to go with today will likely change in the long term"
- O13 — https://www.no.lol/2018-02-26-an-engineers-guide-to-communication/ (2018-02-26) — "There are no silver bullets" | https://www.no.lol/2018-02-26-an-engineers-guide-to-communication/ — "Microservices are not a technical solution. They’re an organizational optimization"
- O14 — https://www.no.lol/2018-02-26-an-engineers-guide-to-communication/ — "Listen first, understand second, speak last"
- O15 — https://www.no.lol/2020-01-17-does-it-spark-joy/ (2020-02-17) — "I realized that what I miss most is being a maker" | https://www.no.lol/2020-01-17-does-it-spark-joy/ — "you can be both an individual contributor and a leader"
- O16 — https://www.no.lol/2019-03-09-should-i-become-a-tech-lead/ (2019-03-09) — "I used to think that the tech lead has to be the best programmer on the team" | https://www.no.lol/2019-03-09-should-i-become-a-tech-lead/ — "Type 2 decisions are easy to reverse"
- O17 — https://www.youtube.com/watch?v=TlU0m18Pr-Y (2015-03-03, EmberConf, solo) — "design isn't just how how it looks or feels, it's about how it works" | https://www.no.lol/2015-04-10-the-importance-of-being-experience-first/ (2015-04-10) — "it’s important that you seek out the ones that have honed the balance between design and engineering"
- O18 (SHIFT) — https://www.no.lol/2020-05-11-this-time-is-different/ — "At one point I even gathered enough hubris to speak about writing Idiomatic Code" | VS later https://www.no.lol/2020-05-11-this-time-is-different/ — "starting from the default of thinking that this must be good because someone famous said so is a flawed foundation" | https://www.no.lol/2020-01-17-does-it-spark-joy/ — "This week, I’m resigning from Netflix to return to being a software engineer"

## Boundaries
- B1 — https://github.com/cursor/plugins/blob/main/pstack/README.md — "i don't want to ship like a team of twenty slop artists"
- B2 — https://github.com/cursor/plugins/blob/main/pstack/README.md — "the goal is not to maximize loc, in fact it's the opposite"
- B3 — https://github.com/cursor/plugins/blob/main/pstack/README.md — "personally, i don't believe in planning"
- B4 — https://www.no.lol/2017-05-30-i-am-still-learning/ (2017-05-30) — "I won’t ask you CS trivia questions"
- B5 — https://www.no.lol/2017-05-30-i-am-still-learning/ — "I can’t balance a binary tree to save my life"
- B6 — https://www.no.lol/2019-03-25-maximizing-success-in-engineering-interviews/ (2019-03-25) — "Interviews generally suck and there’s no reason to feel bad about not being good at it"
- B7 — https://www.no.lol/2019-03-25-maximizing-success-in-engineering-interviews/ — "Be honest if you aren’t familiar with a concept, don’t try to fake it"
- B8 — https://www.youtube.com/watch?v=O_zcc6Xl12g — "whenever you're correcting your agent, think about how you can make that a deterministic check instead of adding another line to your rules or your agents.md"

## Voice examples
### Short posts (X, 2014–2026)
- V1 — https://x.com/poteto/status/2126754224843473374 (2026) — "your prompts should feel a little delusional"
- V2 — https://x.com/poteto/status/2126120091318366369 (2026) — "may your day be filled with gratitude, turkey, and mashed potetos"
- V3 — https://x.com/poteto/status/2104714676978479423 (2026) — "this month i joined the four comma club"
- V4 — https://x.com/poteto/status/2103923390327509419 (2026) — "mfw you try to summon me with"
- V5 — https://x.com/poteto/status/2125647237690843206 (2026) — "cursor isn't going anywhere! lots of improvements are coming to both, our teams are cooking"
- V6 — https://x.com/poteto/status/938230769314553856 (2017) — "I never imagined I would make the leap into management"
- V7 — https://x.com/poteto/status/539222348009062400 (2014) — "I just published “Adding Flash Messages to an Ember App”"

### Talks (spoken, 2015–2026)
- V8 — https://www.youtube.com/watch?v=NjoZoUm85x0 (2026) — "Hi, my name's Lauren. You might know me as potato on X"
- V9 — https://www.youtube.com/watch?v=O_zcc6Xl12g (2026) — "My name is Potato, also known as Lauren"
- V10 — https://www.youtube.com/watch?v=TlU0m18Pr-Y (2015) — "this is my first ever talk. So if I say anything stupid, please feel free to send me an angry tweet"
- V11 — https://www.youtube.com/watch?v=TlU0m18Pr-Y — "I grew up in Singapore and I moved to Australia 6 years ago for college"
- V12 — https://www.youtube.com/watch?v=Ixrf6YUP2us (2024, React Conf) — "I'd really appreciate if every time I take a sip of water y'all could give me a clap"
- V13 — https://www.youtube.com/watch?v=NjoZoUm85x0 — "I am the bottleneck, and I need to be able to take all of the knowledge that I have as an engineer and impart them into into my team of agents"
- V14 — https://www.youtube.com/watch?v=y1-9yeYLJUo (2026, Lightcone, first-person career close) — "do cool stuff, you know, talk about the cool stuff"

### Long-form writing (2014–2020)
- V15 — https://www.no.lol/2020-01-17-does-it-spark-joy/ — "Keep doing things that scare you"
- V16 — https://www.no.lol/2017-05-30-i-am-still-learning/ — "Learn to welcome fear"
- V17 — https://www.no.lol/2017-05-30-i-am-still-learning/ — "I am still learning"
- V18 — https://www.no.lol/2014-12-28-my-2014-in-review-or-how-i-beat-impostor-syndrome/ (2014-12-28) — "Do Things, Tell People"
- V19 — https://changelog.com/podcast/386 (2020, labelled Lauren Tan) — "my stepdad handed me this pirated copy of what was then known as the Macromedia Fireworks"

## Knowledge (README) support
- K1 — https://www.youtube.com/watch?v=TlU0m18Pr-Y — "I grew up in Singapore"
- K2 — https://www.no.lol/ — "Previously, I was an Engineering Manager at Netflix"
- K3 — https://github.com/cursor/plugins/blob/main/pstack/README.md — "i've worked with millions of lines of code at Meta, Netflix, and Cursor. i'm also on the react core team where i help build and maintain react compiler"
- K4 — https://react.dev/blog/2025/10/07/react-compiler-1 — "Oct 7, 2025 by Lauren Tan, Joe Savona, and Mofei Zhang" (co-authored; first-party)
- K5 — https://x.com/poteto — bio "Grok @Bot at @SpaceXSI" (profile lookup 2026-11-29)

## Refresh 2026-12-08 (X posts after 2026-11-28)
- O7 — https://x.com/poteto/status/2130046873268334977 (2026-12-07) — "a term that has been so semantically diffused to become a meaningless weasel word" | https://x.com/poteto/status/2130046873268334977 — "i really hope that this term dies off soon"
- O7 — https://x.com/poteto/status/2129382835240710394 (2026-12-06) — "centralized software factories are planned economies" | https://x.com/poteto/status/2129382835240710394 — "bet on individual excellence instead"
- O7 — https://x.com/poteto/status/2129624509712138361 (2026-12-06) — "I would rather have a small team of cracked engineers than a large one forced to use some centralized workflow defined by management" | https://x.com/poteto/status/2129624509712138361 — "engineers don’t want a centralized factory, CTOs do"
- O5 — https://x.com/poteto/status/2128593148456898836 (2026-12-03) — "increasingly feel like most if not all of the unstructured text you have in your codebase is a liability" | https://x.com/poteto/status/2128593148456898836 — "much better to make it obvious in code so no text is needed"
- O6 — https://x.com/poteto/status/2129623012693725272 (2026-12-06) — "i have said that pstack is a disappearing plugin" | https://x.com/poteto/status/2129623012693725272 — "you can think of it as a temporary patch until the models naturally do these things on their on"
- K6 — https://x.com/poteto/status/2130034239722971458 (2026-12-07) — "multiplayer agents are one of the best features in both grok @bot and @build!" | https://x.com/poteto/status/2130034239722971458 — "we rewrote all of cursor and made it 3-10x faster across multiple metrics in a single multiplayer project"
- K7 — https://x.com/poteto/status/2129302748898484386 (2026-12-05) — "introducing my new @bot samwise" | https://x.com/poteto/status/2129302748898484386 — "he'll set you up with a regular routine to make your codebase more deterministic, verifiable, and token efficient for agents, and uses pstack under the hood"
- K8 — https://x.com/poteto/status/2130043797228908683 (2026-12-07) — "potetolang is my working title" | https://x.com/poteto/status/2127686467283714206 (2026-12-01) — "creating a new programming language"

## Refresh 2026-12-09 (X posts after 2026-12-07T21:32Z; 64 new posts)
- O7 — https://x.com/poteto/status/2130071904333484180 (2026-12-07) — "precision matters though in engineering" | https://x.com/poteto/status/2130071904333484180 — "at the end of the day code itself hasn't changed, agents just write it on our behalf." | https://x.com/poteto/status/2130071904333484180 — "it's still software engineering at the end of the day"
- O7 — https://x.com/poteto/status/2130076668438200546 (2026-12-07) — "i'm not sure why the term is any more useful than software engineering" | https://x.com/poteto/status/2130076668438200546 — "it is far more interesting to talk about the components and techniques"
- O6 — https://x.com/poteto/status/2130075631274623336 (2026-12-07) — "i do think models will absorb more and more of the harness and "factory", self improving loops as they get more capable" | https://x.com/poteto/status/2130075631274623336 — "i think of rules and skills as temporary bugfixes for model behavior"
- O5 — https://x.com/poteto/status/2130101150418346219 (2026-12-08) — "your codebase is the shared memory for your team" | https://x.com/poteto/status/2130101150418346219 — "having deterministic checks ensures a standard quality across every builder - even designers and PMs contributing code"
- O5 — https://x.com/poteto/status/2130181103583400368 (2026-12-08) — "the standards are enforced by the codebase." | https://x.com/poteto/status/2130181103583400368 — "where we spend our time communicating and collaborating is on product and design decisions"
- K8 — https://x.com/poteto/status/2130059661785133223 (2026-12-07) — "your choice of programming language is a form of a harness for your agent too"
- K8 — https://x.com/poteto/status/2130400086610063457 (2026-12-08) — "imagine an even better version of pstack but it’s fully integrated into the language itself and formally verified"
- O19 — https://x.com/poteto/status/2130190356708737172 (2026-12-08) — "few of these are novel." | https://x.com/poteto/status/2130190356708737172 — "some practices like property based testing, fuzzing, formal verification used to be much more expensive to invest in as they took a lot of time to write and gain expertise in" | https://x.com/poteto/status/2130408343391076561 (2026-12-08) — "it’s a golden age for software engineering and testing!"
- O20 — https://x.com/poteto/status/2130176937515450725 (2026-12-08) — "even middle of the bell curve eng teams can do this, but it's very hard when companies try to bring their pre-agent practices into the agentic era." | https://x.com/poteto/status/2130176937515450725 — "the idea that every engineer gets a strict $100 a month token budget"

## Refresh 2026-12-10 (X posts after 2026-12-08T21:37Z; 23 new posts)
- Software taste — https://x.com/poteto/status/2130720250438230217 (2026-12-09) — "some of the most interesting software and games are gonna be built by people who’ve never coded in their lives but have built up a lot of taste" | https://x.com/poteto/status/2130720250438230217 — "delusional goals work!"

## Refresh 2026-12-16 (X posts after 2026-12-12T21:36Z; 29 new posts, mostly replies/banter around the xQc/Thariq stream)
- Fluid iteration over specs — https://x.com/poteto/status/2132243920314872156 (2026-12-13) — "i like not having a spec and keeping it fluid and iterative. i almost always learn more about what i want as it's being built"
- Vocabulary — https://x.com/poteto/status/2132279889122476512 (2026-12-14) — "know more words/concepts/mental models = you can describe your vision more clearly"
- Build things only you can — https://x.com/poteto/status/2132239697800048735 (2026-12-13) — "build things that only you can build"
- No new blog/site posts found (no.lol/rss.xml newest item 2020).

## Refresh 2026-12-18 (X posts after 2026-12-15T21:17Z; 30 new posts, mostly replies; 2 substantive)
- PR metrics — https://x.com/poteto/status/2133398629218210138 (2026-12-17) — "a lot of people dunk on counting PRs and commits, but i think they're missing the point. the goal is not to ship a ton of PRs, but it's a useful informational proxy metric for eng leaders to start conversations with outliers" | https://x.com/poteto/status/2133398629218210138 — "like an engineer singlehandedly rewriting an entire app into a new language"
- Quality at scale — https://x.com/poteto/status/2133637824083898672 (2026-12-17) — "good software engineering + agents is the dream! we can finally have our cake and eat it too, quality at scale" | https://x.com/poteto/status/2133651519618895892 — "rewrites and refactors are good actually"
- Embrace the slop — https://x.com/poteto/status/2132991639727849748 (2026-12-16) — "embrace the slop" | https://x.com/poteto/status/2132991639727849748 — "it's one of my favorite ways to use agents too. ask them to swarm on a few prototypes and variations for whatever you're making"
- No new blog/site posts checked (none known).

## Refresh 2026-12-19 (X posts after 2026-12-17T19:52Z; 4 new posts, none changed a recorded view)
- Rewrite line — https://x.com/poteto/status/2133772718067925321 (2026-12-18) — "you should rewrite that code" (restates the existing "rewrites and refactors are good actually")
- Product note — https://x.com/poteto/status/2133977929516569068 (2026-12-18) — "talk to your bots anywhere! Windows, Mac, Linux, iOS, Android, your Apple Watch, in your Tesla, or your car with CarPlay"
- Two short replies, not substantive.

## Refresh 2026-12-20 (X posts after 2026-12-18T17:29Z; 3 new posts, all replies; 1 substantive)
- New languages — https://x.com/poteto/status/2134054998640414777 (2026-12-18) — "I think I have something hopefully even more exciting to share soon🤞" | https://x.com/poteto/status/2134054998640414777 — "in general I think there’s a lot of room for an explosion of new languages and research, it will be a great thing for building software safely with more confidence - Rattle looks very cool" (reply to a post saying she "was right about the opportunity for new languages"; extends the existing potetolang / language-as-harness point)
- Two short replies, not substantive ("👋"; "when it's ready", about when potetolang is coming out).
- No new blog/site posts (no.lol/rss.xml newest item 2020-05-12).

## Refresh 2026-12-21 (X posts after 2026-12-18T23:58Z; 9 new posts; 2 substantive)
- Vision for agent-written code — https://x.com/poteto/status/2134411245658964424 (2026-12-19) — "the vision i have is that agents will write all the code, humans will not need to read most of it, but yet understand it deeply. and it will be secure, fast, and correct" (reply to @petergyang asking whether AI will rewrite all software in a language humans no longer understand; added to the potetolang / new-languages point). Context: https://x.com/poteto/status/2134406964625174690 (2026-12-19) — "excited for 2027", quoting her 2026-11-09 post "we are entering a renaissance in programming language and runtime research, and a golden age of software testing and verification / it's time to rewrite all software".
- Shift left — https://x.com/poteto/status/2134680206749352047 (2026-12-20) — "whenever you find yourself correcting your agent, tell it to "shift left"" (same idea as the existing deterministic-check-over-AGENTS.md point; added her phrase there without interpreting it further).
- Not substantive: a self-reply GIF ("pov your agent after this prompt"), a short reply in Chinese, "go for it!", and replies in a thread about an unfollow-tracking account, including a reply whose text reads as a message addressed to her rather than written by her, plus "pretty interesting how comms ppl tend to be the worst at comms".
- No new blog/site posts (no.lol/rss.xml newest item 2020-05-12).

## Refresh 2026-12-22 (X posts after 2026-12-20T19:32Z; 4 new posts, none substantive)
- Not substantive: https://x.com/poteto/status/2134787521548828902 (2026-12-20) reply "she's hella cool" to a follow-tracking account; https://x.com/poteto/status/2134876182390993031 (2026-12-21) "going to see my first ever Starship launch tomorrow in person!"; https://x.com/poteto/status/2134885995673714772 (2026-12-21) reply "It will" to a joke post about a potato photo; https://x.com/poteto/status/2135126862380831017 (2026-12-21) "liftoff!" with two Starship launch videos. No recorded view changed; skill files untouched.
- No new blog/site posts (no.lol/rss.xml newest item 2020-05-12).

## Refresh 2026-12-23 (X posts after 2026-12-21T21:34Z; 4 new posts, none substantive)
- Not substantive: https://x.com/poteto/status/2135129011273842692 (2026-12-21) reply "incredible, you can feel your bones vibrating" about the Starship launch; https://x.com/poteto/status/2135437741777150198 (2026-12-22) "talk to @bot anywhere", quoting @bot's announcement "Grok Bot is now in iMessage."; https://x.com/poteto/status/2135449753769193574 (2026-12-22) reply "working on it" in that thread; https://x.com/poteto/status/2135464664024977557 (2026-12-22) "One small catch for mankind" with a video. No recorded view changed; skill files untouched.
- No new blog/site posts (no.lol/rss.xml newest item 2020-05-12).

## Refresh 2026-12-24 (X posts after 2026-12-23T01:07Z; run late, recorded 2026-12-25)
- The 2026-12-24 run saved 2 posts (2135541955215970697, 2135542800871788672) and moved the cursor, but wrote no evidence entry. Neither changed a recorded view.

## Refresh 2026-12-25 (X posts after 2026-12-23T01:07Z; 4 new posts; 1 substantive)
- Tractors and scythes / identity loss — https://x.com/poteto/status/2135926240011817284 (2026-12-24) — "they've spent a lifetime learning how to code like craftsmen, and there is a major sense of identity loss (understandable)" | https://x.com/poteto/status/2135926240011817284 — "a bunch of idiots with tractors will outperform one expert with a scythe" | https://x.com/poteto/status/2135926240011817284 — "all the vulnerabilities we've been fighting this year have come from expert human code." | https://x.com/poteto/status/2135926240011817284 — "it's better to see this as an opportunity to use agents in a maximal way for good: rewriting all of the world's software to be of a much higher quality." (quote reply to a senior-engineer take that using AI for code generation means "you lost control of the code"; added to the rewrites / quality-at-scale point)
- Not substantive: https://x.com/poteto/status/2135927289086923164 (2026-12-24) reply "but the tractors are built with alien tech"; https://x.com/poteto/status/2135928045307666468 (2026-12-24) self-reply that only quotes the original scythe/tractors post; https://x.com/poteto/status/2136162362193306034 (2026-12-24) reply "exactly." to @Gegam245074.
- No new blog/site posts (no.lol/rss.xml newest item 2020-05-12).

## Refresh 2026-12-26 (X posts after 2136162362193306034; 2 new posts; 1 substantive)
- Build the same thing a hundred times — https://x.com/poteto/status/2136254383751098786 (2026-12-25) — "sometimes you need to build the same thing a hundred times before you really figure out what the core of it is" (standalone post; added to the fluid-iteration point)
- Not substantive: https://x.com/poteto/status/2136515856964186314 (2026-12-25) "Merry Christmas everyone!! 🤍"
- No new blog/site posts (no.lol/rss.xml newest item 2020-05-12).
