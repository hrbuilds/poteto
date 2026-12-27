---
source: youtube
id: "aie-2026-all-code-is-slop"
url: "https://ai.engineer/api/code/reading-download/transcripts/lauren-tan.md"
created_at: "2026-11-11"
type: youtube
title: "All Code Is Slop (Except Mine) — official AIE transcript (also youtu.be/O_zcc6Xl12g)"
original_path: "content/distill/state/sources/longform/aie-2026-all-code-is-slop.txt"
video: "https://www.youtube.com/watch?v=O_zcc6Xl12g"
speaker: "Lauren Tan (solo talk; machine-generated transcript)"
note: "Official session transcript. ASR errors remain (e.g. slop/slap, Grokbot/Grabbot)."
---

# All Code Is Slop (Except Mine) — official AIE transcript (also youtu.be/O_zcc6Xl12g)

# All Code Is Slop (Except Mine)

Source: https://www.youtube.com/watch?v=ZZ19zhYnDKY

Machine-generated transcript; recognition errors remain. Source-recording timestamps. Boundary-crossing subtitle ends are clipped to this session.

01:01:02 Hello everyone.

01:01:04 Don't know if you can see my slides, but

01:01:06 uh my name is Potato, also known as

01:01:09 Lauren, and I'm very excited to chat

01:01:11 with all of you today. Maybe you can get

01:01:13 a big round of applause for our tech

01:01:15 team helping me with my laptop.

01:01:17 [applause]

01:01:24 Good.

01:01:27 I don't see it.

01:01:34 >> Ah, there you go.

01:01:37 All right. Um, so again, I'm my name is

01:01:40 Potato. Uh, I work on Grabbot at

01:01:43 SpaceXsi.

01:01:45 And can I just get a quick show of

01:01:46 hands? How many of you have ever looked

01:01:49 at code that somebody else wrote and you

01:01:52 thought that's all slap?

01:01:54 >> [laughter]

01:01:55 >> Well, I have too,

01:01:59 but today I'm going to convince you that

01:02:00 you can turn that slop into gold.

01:02:06 Uh, and so I did something crazy last

01:02:08 month and I shipped 3,000 ploy crust to

01:02:11 production. Now, before agents, we never

01:02:14 really cared about volume. Uh, except

01:02:16 for the outliers.

01:02:18 And at my previous company, we called

01:02:20 these people coding machines. people

01:02:22 like Brett Taylor who famously rewrote

01:02:24 all of Google Maps uh in the weekend

01:02:27 just an insanely productive engineer. Uh

01:02:30 and well with agents anyone can now be a

01:02:32 coding machine. And my thesis is that

01:02:35 the job of a software engineer the meta

01:02:37 of being a software engineer is figuring

01:02:39 out how to maintain or even improve the

01:02:42 quality of your code while massively

01:02:44 increasing your productivity.

01:02:47 To get there, some people like to call

01:02:49 this a software factory. Uh, but I like

01:02:51 to keep it simple and I think of it as

01:02:54 all about trust.

01:02:56 Not blind trust, but investing in your

01:02:59 agents environment so you can trust that

01:03:01 your agents are going to do the right

01:03:03 thing. Now, it takes quite a lot of

01:03:06 effort to get there. Um, and it took me

01:03:09 six months to get to a point where I

01:03:11 could ship thousands of pull requests, a

01:03:13 lot of them in my sleep, but it's

01:03:15 certainly possible and it will take you

01:03:18 much less time than I did. So let's

01:03:20 start by talking about how we move from

01:03:22 a low trust environment to a high trust

01:03:25 one.

01:03:27 So this inverse pyramid is how I think

01:03:29 about where to spend time on your agents

01:03:32 environment.

01:03:34 The first two layers are deterministic.

01:03:36 So using your code itself. So things

01:03:38 like good API design, architecture,

01:03:41 refactoring or using lint rules, type

01:03:44 systems, compilers or you know different

01:03:46 kinds of testing. And you can use both

01:03:49 of these layers together to constrain

01:03:51 what agents can do and force them to do

01:03:54 the right thing by default.

01:03:56 Verification, both runtime and formal,

01:03:59 are great tools to layer on to find bugs

01:04:02 and check properties and the invariance

01:04:04 in your system that you want to hold

01:04:05 true and also help you check whether or

01:04:08 not the agent understood your goals and

01:04:10 your intent.

01:04:12 And then finally, you want to layer with

01:04:14 a little bit of pros. So things like

01:04:16 rules, skills, agents.mmd, things that

01:04:20 require judgment.

01:04:23 But let's start with your codebase.

01:04:25 Agents generate their outputs based on

01:04:27 their inputs. And so the the quality of

01:04:30 the input really matters. And it just so

01:04:32 happens that your codebase is one of the

01:04:34 largest inputs. So whenever you're

01:04:37 correcting your agent, think about how

01:04:39 you can make that a deterministic check

01:04:41 instead of adding another line to your

01:04:43 rules or your agents.mmd because it's

01:04:46 far more reproducible when it's in code

01:04:48 and it lets you trust it more.

01:04:51 And the analogy that I like to use is

01:04:53 that your codebase is kind of like a

01:04:55 garden. You know, code used to arrive a

01:04:58 few pull requests at a time. And uh I

01:05:01 remember going into work in 2024 and

01:05:04 reviewing the three pull requests that

01:05:06 my colleagues wrote colleagues wrote and

01:05:08 today that number is more like 300. So

01:05:12 uh you know every engineer is now a team

01:05:14 of hundreds or even thousands of agents

01:05:17 and code is arriving so rapidly that it

01:05:20 almost feels like a continuous stream

01:05:22 and it almost feels organic like a

01:05:25 living thing.

01:05:27 And in this analogy, your codebase, the

01:05:30 constraints that you impose, the

01:05:32 guardrails that you put up are the

01:05:34 concrete foundations that the new code

01:05:36 that your agents write grow around just

01:05:39 like uh the building in this picture.

01:05:42 And so in many ways, the job of being a

01:05:43 software engineer is kind of becoming

01:05:45 like gardening

01:05:48 because code is the biggest input for

01:05:50 agents. It means that any workarounds um

01:05:54 anti-atterns deprecated code tech is now

01:05:58 likely to be just copied by the next

01:05:59 agent since it looks like the

01:06:01 established pattern in your codebase and

01:06:04 uh it's like you have some weeds or

01:06:07 pests growing in your garden and then

01:06:09 they spread everywhere before you know

01:06:11 it.

01:06:15 So you want to make your codebase as

01:06:17 pristine as possible so that agents are

01:06:19 always copying the good stuff. All

01:06:22 right, let's look at some real examples.

01:06:24 Uh so Dune is a client framework that we

01:06:27 created for graphbot to implement this

01:06:29 idea for organic architecture.

01:06:32 It's not really that interesting

01:06:33 technically. Uh you can kind of think of

01:06:35 Dune as um kind of like Nex.js for

01:06:38 Electron apps. But the interesting part

01:06:40 of Dune is that it has a lot of

01:06:42 constraints and lit rules that we've

01:06:44 encoded uh a lot of the lessons that

01:06:46 we've learned building desktop

01:06:48 applications.

01:06:50 And one such lesson is that anything

01:06:52 that requires nuance to use well often

01:06:55 leads to slop. Uh you know your classic

01:06:58 example is uh you know use effect in

01:07:00 React, right? It has its use cases uh

01:07:03 but it's often misused. You know some

01:07:05 people joke that you need a PhD to use

01:07:07 use effect. Um and in in other words, it

01:07:10 really requires a lot of nuance to use

01:07:13 ball and agents are not good at using

01:07:15 it. Um so our solution has been to just

01:07:19 ban it in product code and it's really

01:07:21 only allowed in some places inside of

01:07:24 Dune APIs

01:07:26 and effectively this problem has now

01:07:28 been categorically eliminated and we

01:07:31 never need to catch that during code

01:07:32 review again.

01:07:34 Another interesting pattern that we use

01:07:36 is context through directory structure.

01:07:39 Uh so one antiattern that we saw with

01:07:41 cursor which is an electron app is that

01:07:44 agents would often import main thread

01:07:46 code into the renderer thread which

01:07:48 would cause long tasks and jank.

01:07:52 So in uh grapot and in dunes we've made

01:07:55 this very very conventional. Uh we have

01:07:57 these two top level directories

01:07:59 literally called electron renderer and

01:08:01 electron main and imports between them

01:08:04 are forbidden or banned by our

01:08:06 dependency graph analyzer and some lint

01:08:09 rules. And again you know these are

01:08:11 simple lint rules to set up but it means

01:08:13 one less thing that we need to review

01:08:15 and think about uh you know during code

01:08:18 review.

01:08:20 And then one more surprising thing that

01:08:23 I've seen is agents using markdown. So

01:08:26 things like documentation, uh, code

01:08:28 comments, rules or skills, and they use

01:08:31 this as a place to write down their

01:08:33 justifications for not doing the right

01:08:35 thing. Or, I don't know if you've ever

01:08:37 seen this, but they'll over rotate on

01:08:39 some small correction that you made, and

01:08:41 they treat it like a hard rule that can

01:08:43 never be broken ever again.

01:08:46 And here's another example from cursor.

01:08:49 So agents really loved using imperative

01:08:51 timers. So things like set timeout,

01:08:53 request animation frame, request idle

01:08:55 call back. And they were using these as

01:08:57 quick fixes because they were really

01:09:00 patching over an architecture clash

01:09:02 between uh VS Code's imperative style

01:09:05 and React's declarative style.

01:09:08 So our choice of architecture actually

01:09:10 made both the client and the agent

01:09:13 performance much worse. And if you've

01:09:16 ever done any performance work in

01:09:17 JavaScript, you'll know that when you

01:09:18 have tons of timers being rapidly

01:09:20 created and destroyed causes a lot of uh

01:09:23 major garbage collection, which causes a

01:09:25 lot of lag and jen. Uh but the worst

01:09:28 part is that agents wrote a lot of code

01:09:30 comments like you can see in red here

01:09:32 explaining why this quick fix was

01:09:34 justified and before you know it, we had

01:09:38 timers spreading everywhere and the you

01:09:40 know the performance of the app really

01:09:42 suffered.

01:09:44 Now in Grockbot uh we learned our lesson

01:09:47 there and we decided to just ban 99% of

01:09:49 comments uh because they go stale

01:09:52 easily. Uh you know humans just really

01:09:54 don't bother reading the comment slop

01:09:56 anyway. And again it gives an agent the

01:09:59 an escape hatch to justify not doing the

01:10:02 right thing because it's hard. Um and

01:10:05 the worst part about comments though is

01:10:07 that they're not enforcable. So what

01:10:09 seems well-intentioned, you know, like

01:10:12 I'm going to tell the the next agent not

01:10:14 to do something, never ends up actually

01:10:16 being anything that you can trust. So in

01:10:20 Grockbot and Dune and in Dune, uh we now

01:10:22 have lint rules that give uh good and

01:10:25 very helpful error messages telling the

01:10:27 agent to fix the root cause, the real

01:10:30 problem, uh rather than just patch

01:10:32 around it.

01:10:34 And so our general principle is that

01:10:36 every time we correct our agents, it

01:10:37 turns into one of these deterministic

01:10:39 checks or we think about how to

01:10:41 categorically eliminate that problem in

01:10:43 the code through better API design,

01:10:45 through better uh architecture. And if

01:10:48 you do this enough times, you'll find

01:10:50 that you have just less things to look

01:10:53 out for in code review. And at some

01:10:55 point, you'll realize there's there's

01:10:57 nothing left to review, and you can just

01:10:59 let agents merge their most of their own

01:11:01 pull requests.

01:11:04 All right. Uh, moving on. Verification

01:11:07 is also a really big part of how we make

01:11:09 our agents more autonomous and also

01:11:12 increase our confidence and trust in

01:11:13 their work. And our code review process

01:11:16 has now really shrunk into looking at

01:11:18 verification artifacts instead. So

01:11:20 things like videos, screenshots,

01:11:22 diagrams, formal verification.

01:11:26 Um, and the most basic example of this

01:11:28 is runtime verification. uh which is

01:11:30 just a fancy way of saying giving your

01:11:32 agent a way to run the code for itself

01:11:34 and use debugging tools that you know

01:11:36 human developers use as well like the

01:11:38 Chrome DevTools protocol. Um in our

01:11:41 runtime verification skills we have this

01:11:43 thing that we call a feature map and

01:11:45 that's basically kind of like a site map

01:11:48 of all of the features that are

01:11:49 available in your application from the

01:11:51 user's point of view. And so with this

01:11:54 agents don't need to guess when you say

01:11:56 you know the thingy in the left sidebar.

01:11:58 It gives you some shared vocabulary

01:12:01 and we also make use of custom CLIs

01:12:03 inside these skills so that uh agents

01:12:06 can reuse the the CLI and the driver

01:12:09 every time which cuts down on token

01:12:10 usage and is also testable.

01:12:14 Um and then recently we've also started

01:12:16 looking at formal verification. Uh so we

01:12:19 now use TA plus to do some model

01:12:21 checking of major user flows such as uh

01:12:23 notifications across multiple devices

01:12:25 and platforms. Uh we use a lean as well

01:12:28 for proving certain algorithms. Uh for

01:12:30 example, we have our own we wrote our

01:12:32 own custom virtualization library and we

01:12:34 use lean there to check that we don't

01:12:36 have you know flickering or jittering

01:12:38 problems. Um and we're still

01:12:40 experimenting with this approach.

01:12:42 Overall it seems very promising. Uh

01:12:44 we've already found quite a few bugs uh

01:12:46 with formal verification.

01:12:49 uh but it's certainly not a silver

01:12:50 bullet and we're treating it as another

01:12:54 tool, another layer in our agents uh

01:12:57 environment.

01:12:59 Uh and then this is a very fast video

01:13:01 but uh another thing that we just

01:13:03 started looking at is property based

01:13:05 testing as well for UIs. Uh so we use

01:13:07 this library called Bombadil. Um and

01:13:10 this has also caught a few UI bugs for

01:13:12 us already.

01:13:15 Okay, so zooming out, I saw this tweet

01:13:17 from Cindy and six months ago she she

01:13:20 said that she was or she was talking

01:13:22 about not being able to trust her agents

01:13:25 because of subtle bugs that were getting

01:13:27 merged.

01:13:29 And really what was missing for her in

01:13:30 being able to trust her agents was the

01:13:32 verification process. And now 6 months

01:13:35 later, she says that 70% of her daily

01:13:37 tokens go into verification. And I'd say

01:13:40 that that tracks with what I see as

01:13:42 well, that most of my token usage goes

01:13:44 to verification.

01:13:46 And if you really look closely at our

01:13:47 process, none of these things here are

01:13:50 new or novel techniques that we've never

01:13:52 had before.

01:13:54 These are just good software engineering

01:13:56 tools, but ones that might have been

01:13:58 prohibitively expensive to use before as

01:14:01 they were hard to understand or write or

01:14:03 maintain. But agents drastically cut

01:14:06 this cost down. And really, we're

01:14:08 entering a golden age of software

01:14:10 testing and verification because agents

01:14:12 let us test everything to a much greater

01:14:14 degree than used to be economical.

01:14:18 And then formal verification can also

01:14:20 help you better reason about how your

01:14:22 product should work and whether your

01:14:23 agents really understand your intent and

01:14:25 goals. Uh I made this new skill called

01:14:28 state chart uh in my plug-in PAC potato

01:14:31 stack uh which helps you visualize state

01:14:33 machines from uh from the user's point

01:14:36 of view. Uh, and it's I find this much

01:14:38 easier to review alongside the videos

01:14:40 and screenshots that we provide. Um, and

01:14:43 so that's been great. Sorry for the

01:14:45 flashbang. Uh, okay. Now, let's look at

01:14:48 what the promised land looks like. What

01:14:51 do you get in return for all of this uh,

01:14:53 you know, investment?

01:14:56 So, on the graphbot team, our velocity

01:14:58 is uh, taking off and rapidly

01:15:00 increasing. And last month, our team

01:15:02 shipped a ridiculous 11,000 pull

01:15:06 requests to production, which is a wild

01:15:08 number. And our pace of releasing the

01:15:12 client has also increased. And we cut a

01:15:14 new stable version about once a day.

01:15:18 And then the core team is also shipping

01:15:20 much more. And we also have uh a lot

01:15:22 more casual or driveby contributors who

01:15:25 don't always have a lot of context uh

01:15:28 but they're also contributing. Um, and

01:15:30 in October we had about 227 people who

01:15:34 contributed at least one pull request.

01:15:38 So despite this velocity accelerating,

01:15:40 you might be thinking to yourself like,

01:15:41 isn't this going to be chaos? You know,

01:15:43 isn't this going to be a bunch of slop?

01:15:45 But actually, the number of uh PRs that

01:15:47 get reverted has actually gotten lower

01:15:49 on a relative basis and is steady at

01:15:51 about half a percent.

01:15:54 But I think the really interesting thing

01:15:56 about this shipping pace and this volume

01:15:58 of pull requests is that the performance

01:16:02 of Grathbot has stayed not just stable

01:16:04 but has improved on multiple dimensions

01:16:06 compared to when we launched. So startup

01:16:09 typing, opening new chats, switching

01:16:12 chats, all of this has gotten faster and

01:16:15 keep in mind Grathbot is still an

01:16:17 Electron app for now. Uh so there is a

01:16:20 ceiling, right? But it's already much

01:16:22 faster than many other agent UIs out

01:16:25 there. And for an Electron app with this

01:16:29 high velocity and this many people

01:16:31 contributing, I'd say that's pretty

01:16:33 good.

01:16:35 So before you jump into building out a

01:16:37 software factory and you know automating

01:16:39 everything that you can, whenever you

01:16:41 correct your agent, try and do it by

01:16:43 improving your codebase first. you know,

01:16:45 start with a lint rule to prevent new

01:16:47 occurrences of anti-atterns and then

01:16:49 clean up those uh old patterns as well

01:16:52 and then make sure that your

01:16:53 verification story is really strong.

01:16:56 A lot of this work is a prerequisite to

01:16:58 automation anyway. And if your inner

01:17:01 coding loop uh produces slop, then

01:17:04 automating that loop just produces more

01:17:06 slop and you need to throw more and more

01:17:08 and more tokens at the problem, which we

01:17:10 all know is very expensive.

01:17:13 And once you've made these investments

01:17:14 into, you know, code into your codebase,

01:17:17 static analysis, runtime informal

01:17:19 verification, you'll start to find that

01:17:21 many things become possible with these

01:17:24 foundations and that you can really

01:17:26 easily build your own factory on top of

01:17:28 these foundations.

01:17:31 And when you're ready, Grabbot is a

01:17:32 great way to build that uh outer loop.

01:17:34 We have tons of connectors, routines

01:17:36 that can kick off cursor cloud agents

01:17:38 and projects uh which let you

01:17:40 orchestrate thousands of hundreds or

01:17:43 even thousands of agents. And as a quick

01:17:45 example, you know, whenever we cut a new

01:17:47 release now, Grockbot will automatically

01:17:49 spin up a new cursor project for us that

01:17:52 will fuzz the entire application, the

01:17:54 entire build, and it will find bugs uh

01:17:56 by running the app and using it like a

01:17:58 real user. And then it's going to open

01:18:01 fixed PRs for each of those bugs that it

01:18:03 finds and it's going to automerge it as

01:18:05 uh crazy as that sounds. And that's

01:18:08 because our code base is good enough

01:18:10 that pull requests tend to just be good

01:18:12 by default. And most product code that

01:18:14 we land no longer really requires deep

01:18:16 human review.

01:18:20 So when you have solid foundations and

01:18:23 good organic architecture, you can turn

01:18:25 slop into gold and you can ship with

01:18:28 high quality uh high velocity without

01:18:31 compromising on quality. My name is

01:18:33 Potato, also known as Lauren. Thanks you

01:18:36 again for listening to my talk.
