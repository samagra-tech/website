import"../chunks/CWj6FrbW.js";import"../chunks/DIpl4LQd.js";import{ae as A,ap as w,aq as a,ar as e,au as x,a as v,ah as _,aF as H,m as D,at as n,as as t}from"../chunks/D76EznUv.js";import{h as C}from"../chunks/ByqTpMxX.js";import{s as o}from"../chunks/D0q8z90i.js";import{i as F}from"../chunks/DDV59SRf.js";const G=""+new URL("../assets/doodle.CqHoeuhr.jpg",import.meta.url).href,j=""+new URL("../assets/hero-story.CYlTQA10.mp4",import.meta.url).href,q=""+new URL("../assets/hero-story-poster.IJAtn_vQ.jpg",import.meta.url).href,V=""+new URL("../assets/founder-section.Bt5Pd9fM.jpg",import.meta.url).href;var L=w('<meta name="description" content="I handed a coding agent my doodled characters and a storyboard for our landing page. Here is how it went.">'),R=w(`<article class="blog-post"><header><h1>How good is AI with 2D animations? An experience report</h1> <p class="subtitle svelte-7vdc37">I handed a coding agent my doodled characters and a storyboard for our
      landing page. Here is how it went.</p> <div class="metadata">on <time></time> <span>by Sudhakar Rayavaram</span></div></header> <div class="content"><p>As of December 2026, software development looks like a problem solved by
      AI agents. Software engineering and design may not be. Not yet.</p> <p>A small weekend project made this clear to me.</p> <h2>A lazy Sunday evening</h2> <p>I have always been interested in creating animations, and in using
      visuals to tell a story or explain a complex topic.</p> <p>On a lazy Sunday evening, I was thinking about how to make the Samagra
      Tech landing page more interesting. Why not add some fun storytelling
      with animation?</p> <p>I already knew AI coding agents had become very good at implementation.
      So I spent a couple of hours on it. I was happy with the result. You can
      see it on <a href="/">the landing page</a>.</p> <h2>The characters took the longest</h2> <p>I started by doodling concept characters for the story on paper.</p> <figure class="svelte-7vdc37"><img class="doodle svelte-7vdc37" alt="Hand-drawn concept characters from a notebook: detailed people and robots on the left, and the simpler person and robot made of separate shapes on the right"> <figcaption class="svelte-7vdc37">From my notebook. The simple ones on the right are what I settled on.</figcaption></figure> <p>This took more time than the whole development :)</p> <p>Once I decided to keep the characters simple and identifiable, I took a
      photo of the page and handed it to Google's Nano Banana 3. It was super
      fast. It created perfect SVG files for what I uploaded.</p> <h2>A storyboard instead of a spec</h2> <p>SVG groups are easy to animate. So I gave my Claude agent the characters,
      and a storyboard for each section of the page.</p> <p>Here is the storyboard prompt for the first one, the animation above the
      fold. Typos and all.</p> <blockquote class="prompt svelte-7vdc37"><p class="svelte-7vdc37">Here is the storyboard for the ATF highlighted section. use the bottom
        edge as the floor for this animation. the overlay for these characters
        should be gray of the below section so that it looks like these
        characters when animated looks like an extension from the below ground.</p> <p class="svelte-7vdc37">First put 6 different humans arising from the ground and they start
        moving their hands to create different pieces that will float above and
        form a system on the top. this system should be like something like a
        complex machinery with each part handed over from one person to the
        other and finally floating up to fit on the system that is floating. -
        this is the before scenario</p> <p class="svelte-7vdc37">Then, all these humans pop down and instead 6 agents popup (rubber band
        effect?) with one human in the middle a bit in higher level above these
        agents and he is controlling these agents like puppets. each agent
        creates the pieces of the complex machinery and they directly float
        above to fit into the complex machinery</p></blockquote> <p>In five minutes, I had the result. I was surprised. Honestly, I did not
      expect Claude Fable to do this well on the first attempt.</p> <p>See for yourself.</p> <figure class="svelte-7vdc37"><video controls loop playsinline="" preload="metadata" class="svelte-7vdc37"></video> <figcaption class="svelte-7vdc37">The animation above the fold, recorded from the landing page. No sound.</figcaption></figure> <h2>What I ended up correcting</h2> <p>My edits were never about rendering flaws. They were not about how it
      chose to "direct" my story either.</p> <p>They were mostly changes to the narrative, and corrections to timing. Too
      slow in some places. Too fast in others.</p> <p>It felt like talking to someone at a much higher plane of thinking,
      without worrying about the finer implementation details.</p> <p class="pullquote">This is the real power AI brings to creators. It moves us to a higher plane of abstraction.</p> <h2>Then I went overboard</h2> <p>I started enjoying this. I think I went overboard and added animations
      to every card on the page.</p> <p>Then I thought, what if the animations were interactive? Something fun
      that visitors to the site can mess with?</p> <p>Go to <a href="/#founder">the section with my photo</a> and click on it.
      See what happens.</p> <figure class="svelte-7vdc37"><a href="/#founder"><img alt="The 'Why work with us' section of the landing page, with the founder held up on a small scaffold" class="svelte-7vdc37"></a></figure> <h2>What I miss</h2> <p>I confess, I sometimes miss getting into the weeds of building these
      things. The brainstorming. Deciding on an approach.</p> <p>For example, Claude chose to animate these SVGs on the main JavaScript
      thread. A loop updates the attributes of the SVG parts 60 times a second
      to keep the motion smooth.</p> <p>If I had built it on my own, it would have taken me at least a couple of
      days. My first thought would have been CSS transforms with delays, each
      element timed for when it should move. Then I would have thought about
      rendering the SVGs on a canvas, away from the main thread.</p> <p>For a landing page like this, it does not matter. The loop takes less than a millisecond per frame.</p> <p>In a web application with a lot happening on the main thread, it would
      matter. Knowing that difference is still engineering.</p> <h2>What next?</h2> <p>The software development landscape is up for a major overhaul.</p> <p>India has a huge talent pool. Much of it has relied on grassroots,
      narrowly focused, repeatable tech work that depends on head count. I am
      not sure what the impact on it will be.</p> <p>Time will tell.</p></div></article>`,2);function B(y,b){A(b,!1);const p=new Date("2026-12-15"),I=p.toLocaleDateString("en-US",{year:"numeric",month:"long",day:"numeric"});F();var s=R();C(l=>{var T=L();H.title="How good is AI with 2D animations? An experience report | Samagra Tech",v(l,T)});var i=e(s),c=a(e(i),4),m=a(e(c));m.textContent=I,n(2),t(c),t(i);var g=a(i,2),r=a(e(g),16),k=e(r);o(k,"src",G),n(2),t(r);var h=a(r,18),d=e(h);o(d,"src",j),o(d,"poster",q),d.muted=!0,n(2),t(h);var f=a(h,20),u=e(f),S=e(u);o(S,"src",V),t(u),t(f),n(20),t(g),t(s),x(l=>o(m,"datetime",l),[()=>p.toISOString()],D),v(y,s),_()}export{B as component};
