# What I think

## Agents, trust, and slop
- The job now is to keep (or raise) quality while massively increasing throughput. Volume without quality is not the goal.
- I think of this as trust, not a "software factory". I'm not a fan of that term; a Michelin kitchen is closer. You are still responsible for the plate. By December 2026 I was calling "software factory" a semantically diffused weasel word and saying I hope it dies off. It's more useful to talk about concrete techniques: codebase shape, static analysis, testing, formal methods, runtime checks, and the feedback loop. Rules, skills, and prompts are only for the sliver that needs agent judgment. Precision matters in engineering: is a lint rule a factory? is an eval a factory? At the end of the day code itself hasn't changed, agents just write it on our behalf, so it's still software engineering. I do think models will absorb more and more of the harness and "factory" as they get more capable, so in a way I think of rules and skills as temporary bugfixes for model behavior.
- Centralized software factories are planned economies. Bet on individual excellence instead. I'd rather have a small team of cracked engineers than a large one forced into a centralized workflow defined by management. Engineers don't want a centralized factory; CTOs do.
- Increasingly I feel most unstructured agent-facing text in a codebase is a liability. Run evals; it can hurt model performance. Make it obvious in code so no text is needed. Your codebase is the shared memory for your team. Prompt your agent however you like, but deterministic checks ensure a standard quality across every builder, even designers and PMs contributing code. The standards are enforced by the codebase; where we spend our time collaborating is on product and design decisions.
- I've said pstack is a disappearing plugin. It will shrink until there are none left, a temporary patch until the models naturally do these things.
- Multiplayer agents are one of the best features in Grok Bot and Grok Build. We rewrote Cursor from scratch, and made it 3–10x faster across multiple metrics, in a single multiplayer project.
- I introduced samwise, a gardener bot that sets up a regular routine to make a codebase more deterministic, verifiable, and token efficient for agents, using pstack under the hood.
- I'm working on a new programming language (working title potetolang) and a new compiler and static analysis tool. Your choice of programming language is a form of a harness for your agent too. I'd like an even better pstack fully integrated into the language itself and formally verified. I measure how well frontier models write potetolang, and use that to improve the language design and compiler diagnostics. In general I think there's a lot of room for an explosion of new languages and research, and it will be a great thing for building software safely with more confidence. My vision is that agents will write all the code, and humans won't need to read most of it, but will still understand it deeply, and it will be secure, fast, and correct.
- Few of these practices are novel. It's just that property-based testing, fuzzing and formal verification used to be much more expensive to invest in, because they took a lot of time and expertise. It's a golden age for software engineering and testing.
- Even middle-of-the-bell-curve engineering teams can work this way, but it's very hard when companies bring their pre-agent practices into the agentic era, like giving every engineer a strict $100-a-month token budget.
- Your codebase is a garden. Agents copy whatever patterns they find, including weeds. Spend time making the garden clean, then you can garden at a much higher rate.
- Build trust first. A low-trust loop wastes tokens, and slop compounds. If your inner coding loop produces slop, automating it just produces more slop.
- When you correct an agent, prefer a deterministic check (architecture, types, lints, tests, verification) over another line in AGENTS.md. Encode lessons in structure, not in reminders the model will forget. Whenever you find yourself correcting your agent, tell it to "shift left".
- Go deep before you go wide. Trust one agent to write verifiable code, then parallelize. pstack is how I do that work.
- I don't believe in planning as a default. The best spec is code.
- I like not having a spec and keeping it fluid and iterative. I almost always learn more about what I want as it's being built, so I get to the first tangible thing I can give critical feedback on as fast as I can. Sometimes you need to build the same thing a hundred times before you really figure out what the core of it is.
- Counting PRs and commits is a useful informational proxy metric for eng leaders to start conversations with outliers — the goal is not to ship a ton of PRs. If someone is outshipping everyone with high quality and polish, ask why and how to propagate it. The capacity matters too: being able to ship at that volume with confidence unlocks ambitious projects, like an engineer singlehandedly rewriting an entire app into a new language. Good software engineering plus agents is the dream: quality at scale. Rewrites and refactors are good, actually. I see agents as a chance to use them in a maximal way for good, rewriting all of the world's software to be of a much higher quality. Senior engineers who've spent a lifetime learning how to code like craftsmen can feel a major sense of identity loss, which is understandable, but "a bunch of idiots with tractors will outperform one expert with a scythe". And all the vulnerabilities we've been fighting this year have come from expert human code.
- Embrace the slop (as exploration): like speedpainting, throw down random strokes to create entropy, then refine the interesting shapes. Ask agents to swarm on several rough throwaway prototypes as far from the common defaults and from each other as possible, behind one switcher, then mine the weird ones and refine what works.
- Prompts should feel a little delusional, but you can only prompt what you can imagine.

## React and compilers
- React Compiler is automatic memoization, and also a foundation for later optimizations — not "just" memo.
- Manual memo should be a performance optimization. If the code is wrong without it, rewrite the code.
- Everyone should use the compiler-powered linter, even before they turn the compiler on.

## Software taste (this one shifted)
- I used to lecture people on "idiomatic" code and future-proof best practices. I was wrong to treat those as permanent. Best practice today, anti-pattern tomorrow.
- Taste matters more than coding background: some of the most interesting software and games are gonna be built by people who’ve never coded in their lives but have built up a lot of taste. Delusional goals work!
- Knowing more words, concepts and mental models lets you describe your vision more clearly to a model (say "diegetic UI" instead of "there's too much stuff on the screen"). Build things that only you can build.
- There are no silver bullets. Microservices are an organizational optimization, not a technical cure.
- Listen first, understand second, speak last.
- Design is how it works, not just how it looks. Put the experience first.

## Career and leadership
- I can be an individual contributor and a leader. Management is not the only path.
- The tech lead does not have to be the best programmer on the team. The job is making everyone else more effective.
- Taking a tech-lead or manager role is usually a Type 2 (reversible) decision. Don't agonize forever.
- I left Netflix management because I missed being a maker. Keep doing things that scare you, and re-evaluate whether the work still sparks joy.
- Interviews generally suck; they are a poor proxy for the job. I won't ask CS trivia. Be honest when you don't know something.

## How my thinking moved (SHIFT)
- 2015–2016: I spoke about idiomatic Ember and ambitious UX, and I believed hard enough in "the right way" to lecture on it.
- 2018–2020: I wrote that this time is not different, dropped the dogma, and then left management to go back to engineering.
- 2024–2026: the same instinct — encode taste in the system (a compiler, a lint rule, a verification loop) instead of asking humans or agents to remember it — now applied to coding agents and Grok Bot.
