"use client";

import { localize, type LocalizedText, useLanguage } from "../../language";
import { withBasePath } from "../../paths";
import { SiteFooter, SiteHeader } from "../../site-header";
import styles from "./post.module.css";

const media = (name: string) => withBasePath(`/projects/humanoid/${name}`);

const simTag: LocalizedText = { en: "Simulation only · no hardware", zh: "全是仿真 · 没有实物" };

function Clip({ name, caption, loop = false }: { name: string; caption: LocalizedText; loop?: boolean }) {
  const { language } = useLanguage();
  const text = localize(caption, language);
  return (
    <figure className={styles.figure}>
      <video
        src={media(`${name}.mp4`)}
        poster={media(`${name}.jpg`)}
        controls
        muted
        loop={loop}
        autoPlay={loop}
        playsInline
        preload="metadata"
        aria-label={text}
      />
      <figcaption>{text}</figcaption>
    </figure>
  );
}

function Score({ value, total, label, tone }: { value: number; total: number; label: LocalizedText; tone: "sage" | "clay" }) {
  const { language } = useLanguage();
  return (
    <div className={`${styles.score} ${styles[tone]}`}>
      <strong>{value}<small> / {total}</small></strong>
      <i aria-hidden="true"><b style={{ width: `${(value / total) * 100}%` }} /></i>
      <span>{localize(label, language)}</span>
    </div>
  );
}

function Section({ index, date, title, children }: { index: number; date?: LocalizedText; title: LocalizedText; children: React.ReactNode }) {
  const { language } = useLanguage();
  return (
    <section className={styles.section} id={`part-${index}`}>
      <header className={styles.sectionHead}>
        <span>0{index}</span>
        <h2>{localize(title, language)}</h2>
        {date ? <time>{localize(date, language)}</time> : null}
        {date ? <em>{localize(simTag, language)}</em> : null}
      </header>
      <div className={styles.body}>{children}</div>
    </section>
  );
}

type Knob = { name: LocalizedText; options: LocalizedText[] };

const searchSpace: Array<{ title: LocalizedText; knobs: Knob[] }> = [
  {
    title: { en: "Mechanical", zh: "机械" },
    knobs: [
      { name: { en: "Gear type", zh: "齿轮类型" }, options: [{ en: "Planetary", zh: "行星" }, { en: "Harmonic", zh: "谐波" }, { en: "Cycloidal", zh: "摆线" }] },
      { name: { en: "Gear ratio", zh: "减速比" }, options: [{ en: "Low", zh: "小" }, { en: "Medium", zh: "中" }, { en: "High", zh: "大" }] },
      { name: { en: "Material", zh: "材料" }, options: [{ en: "Mostly fixed", zh: "大部分是固定的" }] },
    ],
  },
  {
    title: { en: "Electrical", zh: "电路" },
    knobs: [
      { name: { en: "Placement", zh: "怎么摆" }, options: [{ en: "Inverter", zh: "逆变器" }, { en: "Control", zh: "控制" }, { en: "Temperature sensing", zh: "测温" }] },
      { name: { en: "Routing", zh: "怎么走线" }, options: [{ en: "No two wires may collide", zh: "谁也不能撞谁" }] },
      { name: { en: "Board layers", zh: "几层板" }, options: [{ en: "Fewer", zh: "少" }, { en: "More", zh: "多" }] },
    ],
  },
];

function SearchSpace() {
  const { language } = useLanguage();
  const t = (en: string, zh: string) => (language === "en" ? en : zh);
  return (
    <figure className={`${styles.figure} ${styles.search}`}>
      <p className={styles.limits}><b>{t("Limits", "限制")}</b><span>{t("How much torque", "力矩多大")}</span><span>{t("How big the joint can be", "关节多大")}</span></p>
      <div className={styles.columns}>
        {searchSpace.map((column) => (
          <div key={column.title.en}>
            <h4>{localize(column.title, language)}</h4>
            {column.knobs.map((knob) => (
              <dl key={knob.name.en}>
                <dt>{localize(knob.name, language)}</dt>
                <dd>{knob.options.map((option) => <span key={option.en}>{localize(option, language)}</span>)}</dd>
              </dl>
            ))}
          </div>
        ))}
      </div>
      <p className={styles.loop}><span>{t("Pick one of each", "每样选一个")}</span><i aria-hidden="true">→</i><span>{t("Check it", "验算")}</span><i aria-hidden="true">→</i><span>{t("Failed? Change something, go again", "不过？换一组，再来")}</span><i aria-hidden="true">↺</i></p>
      <figcaption>{t("Designing a joint, drawn as a search. The options are examples, not the full list.", "把关节设计画成一次搜索。选项只是举例，没有列全。")}</figcaption>
    </figure>
  );
}

const ring: Array<{ area: string; name: LocalizedText; note: LocalizedText }> = [
  { area: "design", name: { en: "Design", zh: "设计" }, note: { en: "Draw a body for the job", zh: "为任务画一个本体" } },
  { area: "make", name: { en: "Manufacturing", zh: "制造" }, note: { en: "Can it be built?", zh: "造得出来吗" } },
  { area: "simulate", name: { en: "Simulation", zh: "仿真" }, note: { en: "Can it move?", zh: "动得起来吗" } },
  { area: "learn", name: { en: "Learning", zh: "学习" }, note: { en: "Can it do the job?", zh: "活干得了吗" } },
];

function Ring() {
  const { language } = useLanguage();
  const t = (en: string, zh: string) => (language === "en" ? en : zh);
  return (
    <figure className={`${styles.figure} ${styles.search}`}>
      <div className={styles.ring}>
        <svg viewBox="0 0 400 400" aria-hidden="true">
          <defs>
            <marker id="ring-sage" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--sage)" /></marker>
            <marker id="ring-clay" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 10 5 0 10z" fill="var(--clay)" /></marker>
          </defs>
          <path d="M275 70A150 150 0 0 1 335 135" stroke="var(--sage)" markerEnd="url(#ring-sage)" />
          <path d="M335 265A150 150 0 0 1 275 330" stroke="var(--sage)" markerEnd="url(#ring-sage)" />
          <path d="M125 330A150 150 0 0 1 65 265" stroke="var(--sage)" markerEnd="url(#ring-sage)" />
          <path d="M65 135A150 150 0 0 1 125 70" stroke="var(--clay)" markerEnd="url(#ring-clay)" />
        </svg>
        {ring.map((step) => (
          <div key={step.area} className={styles[step.area]}>
            <b>{localize(step.name, language)}</b>
            <span>{localize(step.note, language)}</span>
          </div>
        ))}
        <p>{t("Each lap, a new body", "每转一圈，换一个新本体")}</p>
      </div>
      <ul className={styles.ringNotes}>
        <li>{t("Learning finds the problems in design and manufacturing.", "学习，会发现设计和制造上的问题。")}</li>
        <li>{t("A better design lets it learn harder things.", "设计改好了，又能去学更难的东西。")}</li>
      </ul>
      <figcaption>{t("The loop. So far I have gone around it once, all in simulation.", "这个环。到现在我只走了一圈，全在仿真里。")}</figcaption>
    </figure>
  );
}

const credits: Array<{ what: LocalizedText; who: LocalizedText }> = [
  {
    what: { en: "JEPA letter-block idea", zh: "摆 JEPA 的点子" },
    who: { en: "INTACT-zero, RoboParty Lab", zh: "RoboParty Lab 的 INTACT-zero" },
  },
  {
    what: { en: "Dexterous hands", zh: "灵巧手" },
    who: { en: "Wuji Technology's open model (MIT License, © 2025 Wuji Technology)", zh: "舞肌科技的开源模型（MIT 许可，© 2025 Wuji Technology）" },
  },
  {
    what: { en: "Walking", zh: "走路" },
    who: { en: "Trained with SuperMimic's method", zh: "用 SuperMimic 的方法训练" },
  },
  {
    what: { en: "Walking up to the car", zh: "走向车门" },
    who: {
      en: "Unitree's open-source policy (unitree_rl_gym, BSD 3-Clause). Not affiliated with or endorsed by Unitree.",
      zh: "宇树的开源策略（unitree_rl_gym，BSD 3-Clause）。本项目和宇树没有关联，也没有得到宇树认可。",
    },
  },
  {
    what: { en: "Bracelet trick", zh: "手链魔术" },
    who: { en: "Worked out from a clip posted by @DJiafei on X", zh: "从 X 上 @DJiafei 发的一段视频里琢磨出来" },
  },
  {
    what: { en: "Simulator", zh: "仿真器" },
    who: { en: "MuJoCo", zh: "MuJoCo" },
  },
];

export default function HumanoidPage() {
  const { language } = useLanguage();
  const t = (en: string, zh: string) => (language === "en" ? en : zh);

  return (
    <main>
      <SiteHeader />

      <section className={`page-intro section-shell ${styles.intro}`}>
        <p className="section-kicker">BLOG · 2026.12</p>
        <h1>{t("What a RUA can not do?", "RUA 做不到什么？")}</h1>
        <p>{t(
          "I only care about existence here. If it works once in 100 tries, it counts as something a RUA can do.",
          "这里只关注存在性问题：试 100 次，只要做成 1 次，就算做得到。",
        )}</p>
      </section>

      <div className={`section-shell ${styles.sections}`}>
        <Section index={1} title={{ en: "Motivation", zh: "动机" }}>
          <p>{t(
            "There is a kind of story about AI that I love. For the past three or four years, I have been reading comments where people keep saying AI can't do this, and AI can't do that.",
            "我特别喜欢 AI 的一种叙事。差不多从三四年前开始，我会看到一些评论，他们不停地说，AI 这个做不到，那个也做不到。",
          )}</p>
          <p>{t(
            "At first they said AI couldn't write. Then they said its translations were no good. Then they said it couldn't do math. And even if it could do math, even if it could write proofs, it could never discover a new theorem, or invent a new tool.",
            "最开始，他们说 AI 写的文章不行。后来，他们说 AI 给出的翻译不行。再后来，他们说 AI 做不了数学。哪怕能做数学，能做证明，它也发现不了新的定理，发现不了新的工具。",
          )}</p>
          <p>{t("In the end, it all fits one sentence:", "最后，我可以总结出一个句式：")}</p>
          <blockquote>{t("AI is impressive, but AI can't do X.", "虽然 AI 很厉害，但是 AI 不能做 XX。")}</blockquote>
          <p>{t(
            "I have never seen this story end any other way: almost every X has been solved, or is about to be.",
            "我从来没见过这个叙事有第二种结局：几乎每一个 XX，最终都被解决了，或者就快要被解决了。",
          )}</p>
          <p>{t(
            "But when that wind finally reached robotics, what I felt was mostly emptiness.",
            "但是当这阵风真的吹到 robotics 的时候，我感觉到的，更多的是一种虚无。",
          )}</p>
          <p>{t(
            "I love this story because it makes a lot of things suddenly stop mattering. That is my favorite feeling: some things just don't matter anymore. But when I suddenly realized that the thing that didn't matter was me, the joy wasn't there.",
            "我喜欢这种叙事，是因为它会让我突然觉得，很多东西不重要了。这是我最喜欢的一种心理感觉：有些东西不重要了。但当我突然意识到，是我不重要了之后，却没有那种欣喜。",
          )}</p>
          <p>{t(
            "So I decided to think it through. I have always believed there is nothing AI can't do, but I have no evidence for that. So now I am looking for the opposite: something AI can't do. Or rather, something a frontier lab can't do. From here on, when I say AI, I mean the frontier labs, because they have the strongest models and the most compute.",
            "所以我打算思考这个问题。我一直都认为，没有什么东西是 AI 做不到的，但是我这句话没有证据。所以我现在开始寻找，有什么东西是 AI 做不到的，或者说，是 frontier lab 做不到的。从现在开始，AI 指的就是 frontier lab，因为他们有最强大的模型和最强大的算力。",
          )}</p>
          <p>{t("That is my motivation.", "这就是我的动机。")}</p>
        </Section>

        <Section index={2} title={{ en: "A question I couldn't answer", zh: "一个我答不上来的问题" }}>
          <p>{t("My advisor once asked me: is robotics solved? I said I didn't think so.", "我的导师问过我一个问题：robotics 被解决了吗？我认为没有。")}</p>
          <p>{t(
            "Then came a second question. Is there any specific problem in robotics where a RUA has failed? (RUA is short for Robot Using Agent: an LLM controlling a robot.) I couldn't name one.",
            "然后导师又问了我一个问题：在 robotics 的一些具体问题上，有没有什么地方，是 RUA 失败过的？（RUA 是 Robot Using Agent，也就是用 LLM 来控制机器人。）我当时没给出来。",
          )}</p>
          <p>{t(
            "Later, at home, I talked it over with Gemini and with the Claude app, Fable 5.2 in particular. I still couldn't name one. There was panic in that.",
            "后来我在家里，和 Gemini、和 Claude 的 app，尤其是 Fable 5.2，讨论了一些。我发现我还是给不出来。我感到有一种恐慌在里面。",
          )}</p>
          <p>{t(
            "Why panic? China's leading robotics companies, like Unitree and AgiBot, are very good companies. So is DJI. I know many people who work there. They have passion, they have ability, and they never seem to get tired. They truly love robotics, or rather, they love working on something this “advanced.”",
            "恐慌在哪里呢？中国的龙头机器人企业，宇树、智元，还有大疆，都是很好的企业，我认识很多在里面工作的人。他们有激情，有能力，并且似乎永远不会感到疲倦。他们是真心地热爱机器人这个行业，或者说，热爱这种“先进”的行业。",
          )}</p>
          <p>{t(
            "Then it hit me that this so-called advanced work, this so-called gap, could simply be solved by a frontier lab. If a frontier lab took its strongest model and added something like heuristic learning, would it just knock out companies like Unitree and AgiBot? (I mean the design side. I am not counting manufacturing.)",
            "但是我突然间意识到，这种所谓的先进，所谓的 gap，会被 frontier lab 直接解决掉。Frontier lab 要是用他们最强大的模型，加上一些类似启发式学习的东西，会不会直接就踢掉宇树、智元这些企业？（我说的是设计，并没有包括制造。）",
          )}</p>
          <p>{t("So I decided to go and see what it really can't do.", "所以我打算看一看，它到底什么做不到。")}</p>
        </Section>

        <Section index={3} date={{ en: "Dec 22, 2026", zh: "2026 年 12 月 22 日" }} title={{ en: "What I gave it", zh: "我给了它什么" }}>
          <p>{t("I gave my AI a prompt, and everything I had:", "于是我给了我的 AI 一个 prompt。它能够使用我的这些东西：")}</p>
          <ul>
            <li>{t("My Mac mini, with a 10-core M4", "我的 Mac mini，10 核的 M4")}</li>
            <li>{t("My Windows PC, with a 12400F and a 4060 Ti", "我的 Windows 电脑，一块 12400F 加一块 4060 Ti")}</li>
            <li>{t(
              "My Google Ultra subscription, which mostly means three Colabs (if anyone can tell me why my Colab can only use one GPU, please do, because I have no idea)",
              "我的 Google Ultra 订阅，主要是 3 个 Colab（如果有人能告诉我，为什么我的 Colab 只能使用 1 块 GPU，那最好，我也不知道为什么会这样）",
            )}</li>
            <li>{t("A Claude Ultra account", "一个 Claude Ultra 账户")}</li>
          </ul>
          <p>{t("The prompt was a bit long. The short version:", "我给它的 prompt 其实有点长，长话短说就是：")}</p>
          <blockquote>{t(
            "Without infringing any copyright, build me a robot on par with Unitree's. We can get there over many iterations. Everything happens in simulation, but you have to design everything, starting from manufacturing.",
            "在不侵犯任何 copyright 的情况下，我需要你造一台比肩宇树的机器人出来。我们可以通过多轮迭代来完成。所有的一切都在仿真中发生，但是你需要设计所有东西，从制造开始。",
          )}</blockquote>
          <p>{t(
            "Manufacturing here starts from ordinary steel. We don't have to make the steel. From there it builds a humanoid bit by bit: circuit design, simulation, engineering checks. In the end, the whole design goes into simulation environments to be tested, and maybe even onto a few leaderboards.",
            "这里的制造，是从普通的钢材开始，也就是说，钢材还是不用我们造的。从那里一点点把一台人形机器人造出来，包括电路设计、仿真、校核，最后把设计好的东西放进一些仿真环境里测试，甚至去打一些榜。",
          )}</p>
          <p>{t(
            "Almost everything in this system is our own, so when something breaks, we can find our own way to fix it. I wanted to see how far it could get with something this big.",
            "因为在这整个系统中，几乎所有东西都是我们自己的，出了问题我们也可以自己想办法。我想看看，在这么大的一件事里，它到底能做到什么。",
          )}</p>
          <p>{t(
            "I turned on ultracode, but the model was always Opus 5.6 on high. It had to do its own orchestration, sending some of the computing to Colab and some to Windows. The software was Fusion 360 for design, KiCad for circuits, plus Omniverse and Siemens Plant Simulation.",
            "我开启了 ultracode，但是用的模型永远都是 Opus 5.6 high。它需要自己做调度，有些计算放到 Colab 上，有些计算放到 Windows 上。软件是 Fusion 360 做设计，KiCad 做电路，还有 Omniverse 和西门子的 Plant Simulation。",
          )}</p>
          <h3>{t("Then I left it alone", "然后我就没管它了")}</h3>
          <p>{t(
            "I started it, and then I left it alone. I set up a separate session just to read each day's progress from GitHub. Every morning the two of us had a meeting, half an hour to an hour. It reported, and I corrected its course. Most of my corrections were useless, I think. One was useful, and I will get to it later.",
            "启动它之后，我就没管它了。我专门设计了一个 session，用来读取云端 GitHub 上每日的进展。我会在每天早上和它开半小时到 1 小时左右的会，它负责向我汇报进展，我负责对它进行一些纠偏。当然，大部分纠偏其实我觉得没什么用。有一个是有用的，后面我会具体说。",
          )}</p>
          <p>{t(
            "So most of my day still went to my own research. That mostly means studying. Until I figure this out, I don't believe I can come up with a good idea.",
            "也就是说，我一天大部分的时间，依旧放在我自己的研究项目上。当然，这个研究主要是学习。因为在我弄清楚这个问题之前，我不认为我能给出一个好的 idea。",
          )}</p>
        </Section>

        <Section index={4} date={{ en: "Dec 22 to 26", zh: "12 月 22 日到 26 日" }} title={{ en: "What I found", zh: "我发现了什么" }}>
          <p>{t(
            "So what did I find here? Let me start with a classic case: how do you design a knee joint motor?",
            "那我在这里到底发现了什么？我想先用一个很经典的案例：如何设计一个膝关节电机。",
          )}</p>
          <p>{t(
            "I have always thought of it as a parametric process. The mechanical side is actually simple. You take a frameless motor, add a gearbox, and that's it, because all we want out of it is torque.",
            "我一直认为，它本质上是个参数化的过程。机械设计方面其实很简单：一个无框电机，再搭配一个减速器就好了，因为我们要它输出的只是扭矩。",
          )}</p>
          <Clip name="joint" loop caption={{ en: "Simulated cutaway of a joint: motor on the outside, gearbox on the inside. Colors are for reading, and the motion is slowed down.", zh: "关节的仿真剖面：外圈是电机，里面是减速器。颜色是为了好认，转速放慢了。" }} />
          <div className={styles.side}>
            <figure className={styles.figure}>
              <img src={media("board.jpg")} alt={t("Computer rendering of a joint driver board", "关节驱动板的电脑渲染图")} />
              <figcaption>{t("The board that drives a joint. A computer rendering; it has never been made.", "驱动关节的那块板。电脑渲染图，没有做出来过。")}</figcaption>
            </figure>
            <p>{t(
              "The electrical side is one driver board: an inverter circuit, some control circuitry, and some temperature sensing. Overall, there isn't that much freedom in designing a thing like this.",
              "电路设计方面，其实只需要一块驱动板：一块逆变器电路，一些控制电路，还有一些测温的电路就行了。总体而言，设计这么一个东西，不是一件自由度特别大的事情。",
            )}</p>
          </div>

          <h3>{t("Design is a search", "设计是一种搜索")}</h3>
          <p>{t(
            "It hit me after I had followed the AI through the whole knee design. This kind of design is a search. You have some limits, like how much torque and how big the joint can be. Within them, you search over the parameters of every single thing.",
            "当我跟着它完成膝关节设计之后，我突然意识到：这种设计本质上是一种搜索。在一定的限制里，比如力矩多大，比如关节多大，对每一个东西进行参数化的搜索。",
          )}</p>
          <p>{t(
            "Which gears should the gearbox use, planetary or harmonic? What ratio? What material? (The material is mostly fixed, of course.) Circuits are the same. Where does this block go? How do you route the wires so they don't run into each other? How many layers?",
            "这个减速器应该用什么齿轮比较好？是行星齿轮，还是谐波齿轮？减速比应该多大？材料用什么比较好？当然，材料在大部分情况下是固定的。电路设计也是一样：这块部分应该怎么摆？线应该怎么连才不会撞在一起？用几层板？",
          )}</p>
          <SearchSpace />
          <p>{t(
            "The search space is huge, and this is exactly where experience counts. Think of the old electronics engineers, the ones Chinese factories call lao fashi, the old masters. Their ability to find the trick and then search is embedded in their neurons. Or, as a joke: this stuff was always supposed to live in a model's parameters.",
            "这是一个搜索空间巨大的问题，而这其实就是看经验的地方。那些有经验的电子工程师老头们，在工厂里被称为“老法师”。他们这种找到窍门并且搜索的能力，其实是嵌入到他们的神经元里的。换句话说，开个玩笑，这些东西本来就应该存在模型的参数里面。",
          )}</p>
          <p>{t(
            "Then I realized something else. Robot learning only covers controlling the robot. But search is everywhere, in every corner of robotics.",
            "我又突然意识到，robot learning 仅仅是控制机器人。但是搜索这个问题，其实处在机器人的各行各业里。",
          )}</p>
          <blockquote>{t(
            "If your problem is, at heart, a search problem, think hard about whether an LLM is going to kick it to death, or whether a frontier lab will simply replace it.",
            "当你的问题本质上是个搜索问题的时候，你就要好好想想，你这个东西会不会被 LLM 一脚踢死，或者说，被 frontier lab 直接取代掉。",
          )}</blockquote>
          <p>{t("I think it will.", "我认为会。")}</p>

          <h3>{t("Seven rounds, and nothing passed", "搜了七轮，没一个过关")}</h3>
          <p>{t(
            "On the other hand, my Opus ran into serious trouble with this search.",
            "但是在另一方面，在做这个搜索的时候，我的 Opus 其实遇到了非常大的问题。",
          )}</p>
          <p>{t(
            "We designed four different joints for the whole robot. Why four? Because we can't design a separate one for every joint. It makes no engineering sense, and it would cost far too much to manufacture.",
            "我们为整个机器人设计了 4 种不同的关节。之所以是 4 种，是因为我们没办法为每一个关节都设计它自己的。这在工程上就说不通，而且制造的成本实在太高。",
          )}</p>
          <p>{t(
            "For those four joints, Opus 5.6 searched a lot. Seven full rounds. I had ultracode on, so every joint went through all seven. In the end, not one of them passed everything.",
            "而为了完成这 4 种关节的设计，Opus 5.6 做了非常多的搜索，它搜了整整 7 轮。因为我是开着 ultracode 的，也就是说，每种关节都过了 7 轮。最后，没一个能全部过关。",
          )}</p>
          <div className={styles.scores}>
            <Score value={23} total={52} tone="clay" label={{ en: "Large joint: checks passed cleanly", zh: "大关节：干净通过的检查" }} />
            <Score value={7} total={12} tone="clay" label={{ en: "Small joint: checks passed cleanly", zh: "小关节：干净通过的检查" }} />
          </div>
          <p>{t(
            "Some of it was just funny. Once, the whole design had passed, and then it found that one temperature sensing wire didn't connect. It rejected the entire design. Another time, a gear mesh was off by only 10%, and it flatly refused to pass it. It is a stubborn model. I have always thought so.",
            "其中会遇到一些啼笑皆非的事情。比如说，整个设计其实都过关了，结果最后发现一根测温线断掉了，连不上，它就把整个设计都否了。又比如说，某一级齿轮的啮合，其实只差了 10%，它就硬是判不过。这其实是个很倔的模型，我一直这么想。",
          )}</p>
          <p>{t(
            "So here it was: something an LLM can't do today. But this is something Opus 5.6 can't do. It doesn't mean Opus 5.7, Fable 5.5 or GPT 6.3 Astra can't. Still, it is a real problem, one an LLM couldn't solve, and a person had to step in.",
            "而在做这些的过程中，我发现，这其实就是当前 LLM 做不到的一件事情。但是问题在于，这是 Opus 5.6 做不到，不代表 Opus 5.7、Fable 5.5、GPT 6.3 Astra 做不到。所以说，这确实是一个 LLM 做不到的问题，并且必须得有人介入。",
          )}</p>

          <h3>{t("How I stepped in", "我怎么介入的")}</h3>
          <p>{t("My way of stepping in was simple. I told it:", "我最后介入的方法很简单，我就跟它说：")}</p>
          <blockquote>{t(
            "You can relax some of the standards. This is only our first-generation robot. You don't have to get everything right. Some things we will only learn later, in simulation and in robot learning: which parts of the design matter, and which don't matter so much.",
            "你可以适当放宽一些标准，因为我们这只是第一代机器人设计，你不必做到面面俱到。有些东西，我们只有在后面的仿真、后面的 robot learning 中，才知道哪些设计重要，哪些没有那么重要。",
          )}</blockquote>
          <p>{t(
            "This was part of that one useful correction I mentioned. So it loosened up a little. The limits themselves stayed the same, but a design could move on with its failures written down. We decided to buy the smallest joint off the shelf and keep designing the rest ourselves. And it finally got over the bar.",
            "前面说的那个有用的纠偏，有一部分就是这个。最后它做了一些放缩：限值本身没有改，但是没过的可以写下来，带着往前走。我们决定，最小的那一款关节直接采购，剩下的还是自己设计。最后，它跨过了这道坎。",
          )}</p>
        </Section>

        <Section index={5} date={{ en: "Dec 26 to 29", zh: "12 月 26 日到 29 日" }} title={{ en: "Robot learning", zh: "Robot Learning" }}>
          <p>{t(
            "For this part I used the RUA method from a colleague of mine, as our strong baseline. The LLM watches a demonstration, writes a program, tries it, and fixes it by itself.",
            "我在这里使用了来自我一位同事的 RUA 方法，把它作为我们的强 baseline。大模型看一遍示范，自己写程序，自己试，自己改。",
          )}</p>
          <p>{t(
            "For every task from here on, and I mean every task, my input was at most one demonstration. One shot.",
            "接下来的所有任务，记住，是所有任务，我的输入最多只有一条示范，也就是 one-shot demonstration。",
          )}</p>
          <p>{t(
            "There were other things too, like a few words in the prompt about what to do. But I found those weren't that necessary. Give it a demonstration, and it works out what you want. Or maybe my colleague's RUA framework is just well written.",
            "当然，可能还有其他的东西，比如 prompt 里讲解一下要做什么。但是我发现，那些东西没有那么必要。你给它一条示范，它自己就能意识到你要干什么。当然，也有可能是我同事的 RUA 框架写得好。",
          )}</p>
          <div className={styles.scores}>
            <Score value={0} total={100} tone="clay" label={{ en: "Where to put the blocks: told in words only", zh: "积木该摆在哪：只听文字" }} />
            <Score value={99} total={100} tone="sage" label={{ en: "Where to put the blocks: shown one demonstration", zh: "积木该摆在哪：看一条示范" }} />
          </div>

          <h3>{t("Spelling JEPA", "摆 JEPA")}</h3>
          <p>{t(
            "The first task was JEPA: take four letter blocks and spell the word. It is a tribute to the INTACT-zero demo by RoboParty Lab. I later found out that Jiayi Weng seems to have put a bounty on this task. The big names really do have a sense of humor.",
            "我做的第一件事，就是 JEPA：把四块字母积木摆成这个词。这是致敬 RoboParty Lab 的 INTACT-zero 演示。后来我发现，似乎 Jiayi Weng 还给这个任务悬赏了，大佬就是有梗。",
          )}</p>
          <Clip name="jepa" caption={{ en: "RUA spelling JEPA from scattered blocks. Simulation, one take, real-time speed.", zh: "RUA 把散开的积木摆成 JEPA。仿真，一镜到底，原速。" }} />
          <p>{t("I tried three methods, or really, three different prompts:", "对于这件事，我使用了 3 种不同的方法，或者说，3 种不同的 prompt：")}</p>
          <ul>
            <li>{t("Behavior cloning.", "用 behavior cloning 来做。")}</li>
            <li>{t("open_solved_jepa, a repo that is considered a reproduction of the JEPA solution.", "用 open_solved_jepa，这是一个被认为复现了 JEPA 解法的仓库。")}</li>
            <li>{t("My colleague's RUA baseline.", "用我同事的 RUA baseline。")}</li>
          </ul>
          <p>{t(
            "For the first two, I relaxed the rule. They didn't get just one demonstration, they got a hundred. I even gave them an easier job: three blocks were already in place, and they only had to put down the J.",
            "对于前两种，我放宽了要求。它们不只有一条示范，而是有 100 条，至少数据上不是问题。题目也更简单：另外三块已经摆好了，它们只用放一块 J。",
          )}</p>
          <p>{t("Both did badly. RUA had to spell the whole word, and it got every one.", "结果，这两种都很糟糕。而 RUA 要摆完整个词，它全部完成了。")}</p>
          <div className={styles.scores}>
            <Score value={13} total={40} tone="clay" label={{ en: "Behavior cloning: 100 demonstrations, J only", zh: "Behavior cloning：100 条示范，只放 J" }} />
            <Score value={18} total={40} tone="clay" label={{ en: "open_solved_jepa's method: 100 demonstrations, J only", zh: "open_solved_jepa 的方法：100 条示范，只放 J" }} />
            <Score value={40} total={40} tone="sage" label={{ en: "RUA: the whole word", zh: "RUA：摆完整个词" }} />
            <Score value={20} total={20} tone="sage" label={{ en: "RUA: the whole word, from one video", zh: "RUA：摆完整个词，只看一条视频" }} />
          </div>
          <p>{t("Even when I gave it only one demonstration, it still finished them all.", "哪怕我只给它 1 条示范，它依旧可以全部完成。")}</p>

          <h3>{t("A bracelet magic trick — by Yuchen Zhou", "手链魔术——by Yuchen Zhou")}</h3>
          <p>{t(
            "Next, a magic trick: two bracelets link together, then come apart. The AI solved this one easily too.",
            "接下来我用了另一个例子，变魔术：两条手链套在一起，再分开。这个东西也被 AI 很轻松地解决了。",
          )}</p>
          <p>{t(
            "Note that the dexterous hands here are Wuji's. We haven't designed our own yet.",
            "注意，我这里用的是舞肌的灵巧手，因为我们自己的手还没有设计。",
          )}</p>
          <Clip name="bracelets" caption={{ en: "Simulation, real-time speed. The bracelet positions are read straight from the simulator, and there was no formal test.", zh: "仿真，原速。手链的位置直接从仿真里读，也没有正式考过。" }} />

          <h3>{t("The car door — the problem is mechanical design", "车门——问题在机械设计")}</h3>
          <p>{t("Then I set up something harder: opening a car door. With an ordinary door, it does it easily.", "然后我还设计了一个比较难的实验：开车门。普通的车门，它可以很轻松地打开。")}</p>
          <Clip name="door-open" loop caption={{ en: "An ordinary car door. Simulation, 4.5x speed. The car's position is read straight from the simulator.", zh: "普通车门。仿真，4.5 倍速。车的位置直接从仿真里读。" }} />
          <div className={styles.scores}>
            <Score value={20} total={20} tone="sage" label={{ en: "Ordinary door: opened, and standing by the seat", zh: "普通车门：打开，并站到座位边" }} />
          </div>
          <p>{t(
            "My original plan was for it to get in and sit down. It can't, because of our version-one design. Note that this is a design problem, not a robot learning problem. When we worked out the poses, some joints couldn't turn as far as they needed to under load. So it just can't get in. Version two should fix that.",
            "原本我的计划是让它坐上去。但是因为我们第一版的一些设计问题，它坐不上去。注意，这不是 robot learning 的问题，这是设计的问题。我们算过上车的姿势，有些关节在受力的时候，转不到需要的角度。所以它就是上不去。这些应该会在第 2 版设计中解决。",
          )}</p>

          <h3>{t("How far can it go?", "它到底能做到多少")}</h3>
          <p>{t(
            "After that, I wanted to see how much potential RUA really has. So I went back to JEPA and made it harder: blocks scattered anywhere on the table, and somebody moving them halfway through.",
            "后来，我想再去看一下，RUA 到底有多大的潜力。所以我回到 JEPA，把它变难：积木随便散在桌上，中途还有人来捣乱。",
          )}</p>
          <Clip name="nudge" caption={{ en: "Somebody moves the J. It notices, and puts it back. The hand is simulated too. One take, real-time speed.", zh: "有人挪走了 J。它会发现，然后改回来。那只手也是仿真的。一镜到底，原速。" }} />
          <div className={styles.scores}>
            <Score value={298} total={300} tone="sage" label={{ en: "Scattered blocks, no demonstration at all", zh: "积木散开，一条示范都没给" }} />
            <Score value={98} total={100} tone="sage" label={{ en: "Scattered blocks, and somebody moves one", zh: "积木散开，还有人挪走一块" }} />
          </div>
          <p>{t(
            "I was actually hoping to find something it couldn't do. It did all of these. At least among the tasks above, I haven't found anything in robot learning that a RUA can't do.",
            "我其实挺期待，有没有哪些任务是它做不到的。结果发现，上面这些，它都能做到。也就是说，在 robot learning 里面，至少在上面这些任务里，我还没有找到 RUA 做不到的东西。",
          )}</p>
        </Section>

        <Section index={6} date={{ en: "Dec 30, 2026", zh: "2026 年 12 月 30 日" }} title={{ en: "Wrapping up", zh: "小结" }}>
          <p>{t(
            "I spent very, very little energy on this project. (My own research, on the other hand, took a great deal: reading, studying, everything. It just hurt more, because I had no ideas. None at all.)",
            "做这个项目，实际上我花费了非常非常少的精力。（另一方面，我自己的研究，我其实花费了特别多的精力，无论是看，还是学。只不过那个东西更让我感到痛苦，因为没有想法，一点想法都没有。）",
          )}</p>
          <Clip name="overview" caption={{ en: "The whole project in 53 seconds. Simulation and design software.", zh: "整个项目，53 秒。画面来自仿真和设计软件。" }} />
          <p>{t(
            "But I suddenly noticed something new. In robot learning, for any particular task, we have only ever asked whether our robot's body can do it. There are a few things we didn't think about. Is this body simply wrong for the task? Is there a better body for it?",
            "但是我突然间发现了一个新的东西。对于很多特定的任务来说，过去在 robot learning 的视角里面，我们其实只关注我们的本体能不能做到这个任务。有几件事情，我们并没有思考。比如说，我们的本体是不是天生就不适合做这个任务？比如说，有没有更好的本体来做这件事？",
          )}</p>
          <p>{t(
            "So in the end I stopped everything. I wanted to think first, pull it all together, and write this post before starting the version-two design.",
            "所以最后，我让它全部停下来了。我觉得有必要先做一下思考和汇总，写成一篇 blog 之后，再进行第 2 版的设计。",
          )}</p>

          <h3>{t("A loop", "一个环")}</h3>
          <p>{t(
            "Design, manufacturing, simulation, and finally learning: the whole process can be drawn as a loop. Learning turns up more problems in design and manufacturing. Fixing those, in turn, solves more of the learning problems, and lets it take on harder things.",
            "从设计、制造、仿真，最后到学习，这一套过程可以画成一个环。学习的部分，能发现更多制造和设计上的问题。制造和设计上的问题解决了，又反过来解决更多学习的问题，让它去做更难的东西。",
          )}</p>
          <Ring />
          <div className={styles.grid}>
            <Clip name="parts" loop caption={{ en: "Design. A hip part, then the torso. Autodesk screen shots reprinted courtesy of Autodesk, Inc.", zh: "设计。先是髋部的一个零件，然后是躯干。Autodesk screen shots reprinted courtesy of Autodesk, Inc." }} />
            <Clip name="stress" loop caption={{ en: "Design. Warmer colors carry more load. The bending is exaggerated.", zh: "设计。颜色越暖，受力越大。弯曲是放大画的。" }} />
            <Clip name="factory" loop caption={{ en: "Manufacturing. A pretend factory: nearly all the process times are guesses, and the robots in it are stand-ins.", zh: "制造。虚拟工厂：工序时间几乎都是猜的，里面的机器人是替身模型。" }} />
            <Clip name="walk" loop caption={{ en: "Simulation. Version one walking on flat ground, with nobody pushing it.", zh: "仿真。第一版在平地上走路，没有人推它。" }} />
          </div>
          <p>{t(
            "I think this counts as a kind of RSI (recursive self-improvement), and one with a wider scope. I saw a post by Runpei Dong that said:",
            "我觉得，这算是一种 RSI（递归式自我改进），并且是更大范围的 RSI。我看过 Runpei Dong 的一条推文，里面说：",
          )}</p>
          <blockquote>Robotics has a long tradition of building complex behaviors from simpler, reusable modules. Agentic robotics takes the idea one step further by bringing intelligence to the design, composition, and evolution of the modules themselves.</blockquote>
          <p>{t(
            "So this thing really can keep iterating. Redesign the body for a task, do the task, redesign the body again, do it again. The two sides improve bit by bit.",
            "所以我发现，这个东西好像确实可以继续迭代。对于一个任务，重新设计本体，然后继续做，然后再重新设计本体，再继续做，两边一点点迭代。",
          )}</p>
          <p>{t(
            "That looks a lot like RSI inside large models. A new model rebuilds the whole research process from the bottom up, that process produces the next model, and the next model rebuilds the process again. For robots, the difference is that the loop has to include the body.",
            "这似乎和大模型内部的 RSI 有点像：新模型从更底层重构整个研究流程，整个研究流程再研发出新模型，新模型再重构整个研究流程。只不过对于机器人来说，更需要涉及到本体。",
          )}</p>
        </Section>

        <Section index={7} title={{ en: "So, what can't it do?", zh: "所以，它做不到什么？" }}>
          <p>{t(
            "I'll keep this short. I did all of this to find out what a frontier lab can't do, so that I could do it.",
            "最后长话短说。我研究上面这整个东西，目的就是找出有什么东西是 frontier lab 做不了的，这样我就可以做。",
          )}</p>
          <p>{t(
            "Sadly, I didn't find it. Not here, at least. Maybe I never will.",
            "很遗憾，我没找到，至少在这里没找到。也许未来也找不到。",
          )}</p>
          <p>{t("So I am still looking for my research. OK, that's all.", "所以说，我现在的 research 还在看。OK，就这么多。")}</p>
        </Section>

        <section className={styles.credits} aria-labelledby="credits-title">
          <h2 id="credits-title">{t("Credits", "出处")}</h2>
          <dl>
            {credits.map((credit) => (
              <div key={credit.what.en}>
                <dt>{localize(credit.what, language)}</dt>
                <dd>{localize(credit.who, language)}</dd>
              </div>
            ))}
          </dl>
          <p>{t(
            "The AI wrote the robot's task programs beforehand. It is not in the loop while the robot moves.",
            "机器人干活的程序是 AI 事先写好的。机器人动的时候，AI 不在场。",
          )}</p>
        </section>

        <p className={styles.back}><a className="button quiet" href={withBasePath("/blog")}>← {t("All posts", "全部文章")}</a></p>
      </div>

      <SiteFooter />
    </main>
  );
}
