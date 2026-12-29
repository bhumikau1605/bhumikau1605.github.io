import { useEffect, useRef, useState } from "react";



import { useParams } from "react-router-dom";



import { motion, useReducedMotion } from "motion/react";



import {



  ArrowDown,



  ArrowLeft,



  ArrowRight,



  ArrowUp,
  ArrowUpRight,



  Code2,



  ExternalLink,



  Heart,






  Star,



  MousePointer2,



} from "lucide-react";



import { FaGithub } from "react-icons/fa";

import projects from "../data/projects";

import { usePageWipe } from "../context/pageWipe";

import { PhoneDemo } from "./PhoneDemo";

import { WipeLink } from "./WipeLink";



const C = {



  cream: "#F8F1E5",



  ink: "#171717",



  orange: "#FF702E",



  lime: "#E5FF4F",



  lilac: "#B99AFF",



  muted: "#716858",



  sand: "#E9DFCE",



  dark: "#25221F",



};














const techInfo = {
  Firebase: "Firebase SDK initialization is present in the project, but CredCalc's current login flow uses its Node.js backend and JWT authentication.",
  "SGPA/CGPA": "Academic grade-point calculations that help students track their performance.",
  "Resume Generator": "Creates a resume from the student information managed in the platform.",
  Authentication: "Supports secure user access and sessions.",
  Git: "Tracks source-code changes and supports collaborative development.",
  "React 19": "The React version used to build the simulator interface.",
  Axios: "Makes HTTP requests between the frontend and backend APIs.",
  "MongoDB Atlas": "Hosts the MongoDB database used to persist simulation data.",
  Mongoose: "Models MongoDB data and provides schema-based access from Node.js.",
  "GitHub Pages": "Hosts a static web application from a GitHub repository.",
  "HTML/CSS": "Defines the browser game's structure and visual styling.",



  React: "Builds reusable UI components and keeps the interface responsive to changing data.",



  Vite: "Runs the development server and bundles the frontend for production.",



  "Node.js": "Runs JavaScript on the server side.",



  Express: "Handles backend routes and HTTP requests.",



  MongoDB: "Stores application data in a flexible document database.",



  "Firebase Auth": "Firebase authentication service; CredCalc's current sign-in flow is handled by the Express API with JWTs instead.",

  "React Router": "Manages client-side navigation between pages without full page reloads.",

  JWT: "JSON Web Tokens support authenticated requests between the frontend and backend.",

  bcryptjs: "Hashes passwords before they are stored, helping protect user credentials.",



  Cloudinary: "Stores and delivers uploaded images and media.",



  TypeScript: "Adds types to JavaScript, which catches mistakes early.",

  "React Native": "Builds native mobile interfaces using React concepts.",



  Expo: "Simplifies React Native development, testing, and app builds.",



  "React Navigation": "Handles navigation between mobile screens.",



  Appwrite: "Provides backend services such as databases, authentication, and storage.",



  "Tailwind CSS": "Styles interfaces using composable utility classes.",



  Recharts: "Turns application data into React-based charts.",



  JavaScript: "Powers the app's interactive behaviour and application logic.",



  "Socket.IO": "Sends real-time updates between the server and connected clients.",



  HTML5: "Defines the structure of the browser game.",



  CSS3: "Styles the game and creates its visual effects.",



};







function TechChip({ name, index }) {



  const [open, setOpen] = useState(false);



  const description = techInfo[name] || `A technology used to build ${name} into this project.`;







  return (



    <div



      className={`pd-tech-chip pd-chip-${index % 4} ${open ? "is-open" : ""}`}



      tabIndex={0}



      onMouseEnter={() => setOpen(true)}



      onMouseLeave={() => setOpen(false)}



      onFocus={() => setOpen(true)}



      onBlur={() => setOpen(false)}



      onClick={() => setOpen((v) => !v)}



      aria-label={`${name}: ${description}`}



    >



      <span className="pd-chip-dot" />



      <span>{name}</span>



      <span className="pd-chip-info">i</span>







      {open && (



        <span className="pd-tooltip" role="tooltip">



          <strong>{name}</strong>



          <span>{description}</span>



          <i />



        </span>



      )}



    </div>



  );



}







function ProjectArtwork({ project, index }) {



  const [failed, setFailed] = useState(false);







  if (project.image && !failed) {



    return (



      <img



        src={project.image}



        alt={`${project.title} project screenshot`}



        className="pd-preview-image"



        onError={() => setFailed(true)}



      />



    );



  }







  const art = {



    comma: { title: "good things.", subtitle: "FIND YOUR PEOPLE", symbol: "♡" },



    "manpower-simulator": {



      title: "less chaos.\nmore flow.",



      subtitle: "A LITTLE PRODUCTION MAGIC",



      symbol: "↗",



    },



  }[project.id] || {



    title: project.title,



    subtitle: "MADE WITH CURIOSITY",



    symbol: "✳",



  };







  return (



    <div className="pd-art-cover" style={{ background: project.accent }}>



      <span className="pd-art-kicker">SIDE PROJECT CLUB / Nº 0{index + 1}</span>



      <span className="pd-art-symbol">{art.symbol}</span>



      <h3>{art.title}</h3>



      <div className="pd-art-bottom">



        <span>{art.subtitle}</span>



        <span>2026 ©</span>



      </div>



    </div>



  );



}







function ActionLink({ href, children, primary = false }) {



  if (!href) return null;



  return (



    <a



      href={href}



      target="_blank"



      rel="noreferrer"



      className={`pd-action ${primary ? "pd-action-primary" : ""}`}



    >



      {children}



      <ArrowUpRight size={18} />



    </a>



  );



}







// A fresh copy per project, so animations replay and nothing carries over.
export default function ProjectDetails() {
  const { projectId } = useParams();
  return <ProjectPage key={projectId} projectId={projectId} />;
}

function ProjectPage({ projectId }) {



  const go = usePageWipe();



  const reduceMotion = useReducedMotion();



  const heroRef = useRef(null);



  const [pointer, setPointer] = useState({ x: 0, y: 0 });



  const [mouseActive, setMouseActive] = useState(false);







  const index = projects.findIndex((p) => p.id === projectId);



  const project = projects[index];







  // Every project route change starts at the top.



  useEffect(() => {



    window.scrollTo({



      top: 0,



      left: 0,



      behavior: "instant",



    });

    document.title = `${project ? project.title : "Page not found"} — Bhumika`;



  }, [project]);







  const handlePointerMove = (event) => {



    if (reduceMotion || event.pointerType !== "mouse" || !heroRef.current) return;



    const rect = heroRef.current.getBoundingClientRect();



    setPointer({



      x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,



      y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,



    });



    setMouseActive(true);



  };







  const handlePointerLeave = () => {



    setPointer({ x: 0, y: 0 });



    setMouseActive(false);



  };







  const goToProject = (target, event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    go(`/projects/${target.id}`, {
      color: target.color,
      textColor: target.textColor,
      label: target.title,
      x: event.clientX || rect.left + rect.width / 2,
      y: event.clientY || rect.top + rect.height / 2,
    });
  };







  const previous = index >= 0 ? projects[(index - 1 + projects.length) % projects.length] : null;



  const next = index >= 0 ? projects[(index + 1) % projects.length] : null;







  if (!project) {



    return (



      <main className="pd-page">



        <style>{styles}</style>



        <section className="pd-missing">



          <span>404 / WRONG DOOR 🚪</span>



          <h1>This page wandered off.</h1>



          <WipeLink to="/#projects" label="All projects" className="pd-action pd-action-primary">



            <ArrowLeft size={18} /> Back to all projects



          </WipeLink>



        </section>



      </main>



    );



  }







  return (



    <main className="pd-page" style={{ "--accent": project.accent }}>



      <style>{styles}</style>



      <header className="pd-nav">



        <WipeLink to="/#projects" label="All projects" className="pd-back">



          <span className="pd-back-icon"><ArrowLeft size={17} /></span>



          <span>BACK TO PROJECTS</span>



        </WipeLink>



        <WipeLink to="/" label="Home" className="pd-wordmark">Bhumika <span>♡</span></WipeLink>



        <span className="pd-count">{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>



      </header>







      <section



        className={`pd-hero ${mouseActive ? "pd-mouse-active" : ""}`}



        ref={heroRef}



        onPointerMove={handlePointerMove}



        onPointerLeave={handlePointerLeave}



      >



        <div



          className="pd-parallax pd-parallax-one"



          style={{



            transform: `translate3d(${pointer.x * -13}px, ${pointer.y * -11}px, 0) rotate(${pointer.x * -5}deg)`,



          }}



        />



        <div



          className="pd-parallax pd-parallax-two"



          style={{



            transform: `translate3d(${pointer.x * 17}px, ${pointer.y * 12}px, 0) rotate(${pointer.x * 8}deg)`,



          }}



        />







        <div className="pd-hero-meta">



          <span><i /> {project.category}</span>



          <span>MADE WITH CURIOSITY, NOT A TEMPLATE ✳</span>



        </div>







        <div className="pd-hero-grid">



          <motion.div



            className="pd-hero-copy"



            initial={reduceMotion ? false : { opacity: 0, y: 30 }}



            animate={{ opacity: 1, y: 0 }}



            transition={{ duration: 0.6 }}



          >



            <div className="pd-file-tag">



              <span>PROJECT FILE</span>



              <span>NO. 0{index + 1}</span>



            </div>







            <h1 className={`pd-title pd-title-${project.id}`}>



              {project.id === "manpower-simulator" ? (



                <>Manpower<br /><em>Simulator</em></>



              ) : project.id === "stranger-things" ? (



                <>Stranger<br /><em>Things</em></>



              ) : (



                <>{project.title}<span className="pd-title-dot">.</span></>



              )}



            </h1>







            <div className="pd-hero-foot">



              <span className="pd-pill">{project.note}</span>
              {project.role && <span className="pd-pill" style={{ background: "#FF702E" }}>{project.role} ♡</span>}



              <span className="pd-caption">IDEA <b>↗</b> CODE <b>↗</b> TA-DA!</span>



            </div>



          </motion.div>







          <div



            className="pd-hero-art"



            style={{



              transform: `perspective(900px) rotateY(${pointer.x * 7}deg) rotateX(${pointer.y * -6}deg)`,



              transition: mouseActive ? "transform 80ms linear" : "transform 500ms ease",



            }}



          >



            <div className="pd-orbit" aria-hidden="true">



              <svg viewBox="0 0 240 240">



                <circle cx="120" cy="120" r="91" />



                <circle cx="120" cy="120" r="68" />



                <path d="M120 8 L132 35 L160 37 L139 56 L145 84 L120 69 L95 84 L101 56 L80 37 L108 35 Z" />



              </svg>



              <div className="pd-orbit-core">{project.symbol}</div>



            </div>







            <div className="pd-sticker pd-sticker-orange">



              <Star size={16} fill={C.ink} />



              <span>GOOD<br />STUFF!</span>



            </div>



            <div className="pd-sticker pd-sticker-lilac">A LITTLE<br />OBSESSED ♡</div>



            <span className="pd-big-number">0{index + 1}</span>



            <span className="pd-cursor-hint">



              <MousePointer2 size={14} /> MOVE YOUR MOUSE



            </span>



          </div>



        </div>







        <div className="pd-hero-bottom">



          <span>PROBABLY DID THIS WHILST LISTENING TO BANGER SONGS </span>



          <a href="#preview">SCROLL TO EXPLORE <ArrowDown size={17} /></a>



        </div>



      </section>







      <section id="preview" className="pd-showcase">



        <div className="pd-section-head">



          <div>



            <span className="pd-kicker">01 / THE ACTUAL THING</span>



            <h2>Look what<br />I <em>made!</em></h2>



          </div>



          <span className="pd-handwritten">the good stuff is right here ↘</span>



        </div>







        {project.demo ? (
          <PhoneDemo title={project.title} demo={project.demo} color={project.color} />
        ) : (
          <>
        <div className="pd-preview-stage">



          <span className="pd-float-label pd-label-left">THE GOODS ✳</span>



          <div className="pd-preview-window">



            <div className="pd-browser-bar">



              <div className="pd-browser-dots"><i /><i /><i /></div>



              <span>{project.title.toLowerCase().replace(/\s+/g, "-")}</span>



              <span className="pd-browser-status"><i /> PROJECT PREVIEW</span>



            </div>



            <div className="pd-preview-body">



              <ProjectArtwork project={project} index={index} />



            </div>



          </div>



          <span className="pd-float-label pd-label-right">FIG. 0{index + 1}</span>



          <span className="pd-tape" aria-hidden="true" />



        </div>







        <div className="pd-preview-caption">



          <span>{project.image ? "↳ ACTUAL PROJECT SCREENSHOT" : "↳ CUSTOM PROJECT COVER"}</span>



          <span>BUILT FROM SCRATCH, WITH LOVE ♡</span>



        </div>
          </>
        )}







        <div className="pd-quick-links">



          <div>



            <span className="pd-kicker">WANNA TRY IT YOURSELF?</span>



            <h3>Don't just look.<br /><em>Go play.</em></h3>



          </div>



          <div className="pd-quick-actions">



            {project.live ? (



              <ActionLink href={project.live} primary>



                <ExternalLink size={18} /> Live Preview



              </ActionLink>



            ) : project.demo ? (
              <a href="#demo" className="pd-action pd-action-primary">
                <ArrowUp size={18} /> Try the demo
              </a>
            ) : (



              <span className="pd-no-live">LIVE PREVIEW NOT AVAILABLE</span>



            )}



            <ActionLink href={project.github}>



              <FaGithub size={18} /> View on GitHub



            </ActionLink>



          </div>



        </div>



      </section>







      <section className="pd-story">



        <motion.div



          className="pd-story-aside"



          initial={reduceMotion ? false : { opacity: 0, x: -20 }}



          whileInView={{ opacity: 1, x: 0 }}



          viewport={{ once: true }}



          transition={{ duration: 0.5 }}



        >



          <span className="pd-kicker">02 / THE BACKSTORY</span>



          <div className="pd-doodle-star">✳</div>



          <p>Every good idea starts with a tiny “what if?”</p>



          <span className="pd-aside-small">HERE'S MINE ↓</span>



        </motion.div>







        <motion.div



          className="pd-story-main"



          initial={reduceMotion ? false : { opacity: 0, y: 25 }}



          whileInView={{ opacity: 1, y: 0 }}



          viewport={{ once: true }}



          transition={{ duration: 0.55 }}



        >



          <span className="pd-kicker">SO, WHAT IS IT?</span>



          <h2>{project.description}</h2>



          <div className="pd-story-cards">



            <article className="pd-story-card pd-challenge">



              <span className="pd-card-no">01</span>



              <span className="pd-card-label">THE PROBLEM 😵‍💫</span>



              <p>{project.problem}</p>



              <span className="pd-card-decoration">〰</span>



            </article>



            <article className="pd-story-card pd-solution">



              <span className="pd-card-no">02</span>



              <span className="pd-card-label">THE FIX ✨</span>



              <p>{project.solution}</p>



              <span className="pd-card-decoration">↗</span>



            </article>



          </div>



        </motion.div>



      </section>







      <section className="pd-features">



        <motion.div



          className="pd-features-intro"



          initial={reduceMotion ? false : { opacity: 0, y: 20 }}



          whileInView={{ opacity: 1, y: 0 }}



          viewport={{ once: true }}



          transition={{ duration: 0.5 }}



        >



          <span className="pd-kicker">03 / THE GOOD STUFF</span>



          <div className="pd-feature-star">✳</div>



          <h2>Little things.<br /><em>Big difference.</em></h2>



          <p>Here's what this little creation can do.</p>



        </motion.div>







        <div className="pd-feature-list">



          <div className="pd-list-head">



            <span>FEATURES & FUNCTIONALITY</span>



            <span>{String(project.features.length).padStart(2, "0")} ITEMS</span>



          </div>



          {project.features.map((feature, i) => (



            <motion.div



              key={feature}



              className="pd-feature-row"



              initial={reduceMotion ? false : { opacity: 0, x: 16 }}



              whileInView={{ opacity: 1, x: 0 }}



              viewport={{ once: true, amount: 0.3 }}



              transition={{ duration: 0.35, delay: reduceMotion ? 0 : i * 0.07 }}



            >



              <span className="pd-feature-no">{String(i + 1).padStart(2, "0")}</span>



              <span>{feature}</span>



              <span className="pd-feature-icon">{["↗", "✳", "♡", "✦", "→"][i % 5]}</span>



            </motion.div>



          ))}



        </div>



      </section>







      <section className="pd-tech">



        <div className="pd-tech-deco" aria-hidden="true">✳</div>



        <motion.div



          className="pd-tech-inner"



          initial={reduceMotion ? false : { opacity: 0, y: 22 }}



          whileInView={{ opacity: 1, y: 0 }}



          viewport={{ once: true }}



          transition={{ duration: 0.55 }}



        >



          <span className="pd-kicker">04 / THE MAGIC INGREDIENTS</span>



          <h2>My little<br /><em>toolbox.</em></h2>



          <p>Hover or tap a tool to find out what it does.</p>







          <div className="pd-tech-list">



            {project.tech.map((tech, i) => (



              <TechChip name={tech} index={i} key={tech} />



            ))}



          </div>







          <div className="pd-tech-foot">



            <Code2 size={19} />



            <span>DESIGNED · DEVELOPED · ITERATED</span>



            <Heart size={19} />



          </div>



        </motion.div>



      </section>







      <footer className="pd-ending">



        <div className="pd-ending-top">



          <span>THAT'S A WRAP! 🎬</span>



          <span>END OF FILE / 0{index + 1}</span>



        </div>







        <div className="pd-ending-main">



          <div>



            <span className="pd-kicker">OKAY, ONE MORE THING...</span>



            <h2>Ready for<br />the <em>next?</em></h2>



          </div>



          <button



            className="pd-next-card"



            onClick={(event) => goToProject(next, event)}



            style={{ "--next-accent": next.accent }}



          >



            <span className="pd-next-kicker">UP NEXT / 0{(index + 1) % projects.length + 1}</span>



            <span className="pd-next-title">{next.title}</span>



            <span className="pd-next-bottom">LET'S GO <ArrowUpRight size={20} /></span>



            <span className="pd-next-symbol">{next.symbol}</span>



          </button>



        </div>







        <div className="pd-ending-bottom">



          <button onClick={(event) => goToProject(previous, event)}>



            <ArrowLeft size={17} /> PREVIOUS: {previous.title}



          </button>



          <WipeLink to="/#projects" label="All projects">ALL PROJECTS <ArrowRight size={17} /></WipeLink>



        </div>



      </footer>



    </main>



  );



}







const styles = `





  .pd-page {



    --cream: #F8F1E5;



    --ink: #171717;



    --orange: #FF702E;



    --lime: #E5FF4F;



    --lilac: #B99AFF;



    --muted: #51483D;



    background: var(--cream);



    color: var(--ink);



    min-height: 100vh;



    overflow: clip;



    font-family: "Geist Variable", "Segoe UI", sans-serif;

    -webkit-font-smoothing: antialiased;

  }



  .pd-page h1, .pd-page h2, .pd-page h3,

  .pd-page .pd-title, .pd-page .pd-next-title {

    color: var(--ink);

    font-family: "Geist Variable", "Segoe UI", sans-serif;

  }



  .pd-page *, .pd-page *::before, .pd-page *::after { box-sizing: border-box; }



  .pd-page a { color: inherit; text-decoration: none; }



  .pd-page button { color: inherit; font: inherit; }







  .pd-nav {



    min-height: 72px;



    padding: 0 6%;



    display: flex;



    align-items: center;



    justify-content: space-between;



    gap: 16px;



    border-bottom: 1px solid rgba(23,23,23,.2);



    font: 800 11px ui-monospace, SFMono-Regular, Menlo, monospace;



    letter-spacing: .06em;



  }







  .pd-back { display: flex; align-items: center; gap: 10px; }



  .pd-back-icon {



    display: grid; place-items: center;



    width: 34px; height: 34px;



    border: 1px solid var(--ink); border-radius: 50%;



    transition: background .2s, transform .2s;



  }



  .pd-back:hover .pd-back-icon { background: var(--lime); transform: translateX(-3px); }



  .pd-wordmark { font: 700 19px Georgia, serif; letter-spacing: -.06em; }



  .pd-wordmark span { color: var(--orange); }



  .pd-count { opacity: .65; }







  .pd-hero {



    position: relative;



    isolation: isolate;



    padding: 30px 6% 0;



    background:



      radial-gradient(ellipse at 19% 80%, rgba(229,255,79,.28), transparent 38%),



      radial-gradient(ellipse at 76% 40%, rgba(185,154,255,.22), transparent 38%),



      var(--cream);



  }







  .pd-hero-meta, .pd-hero-bottom, .pd-section-head, .pd-preview-caption,



  .pd-quick-links, .pd-list-head, .pd-tech-foot, .pd-ending-top,



  .pd-ending-bottom {



    display: flex; align-items: center; justify-content: space-between; gap: 16px;



  }







  .pd-hero-meta {



    position: relative; z-index: 2;



    font: 800 10px ui-monospace, SFMono-Regular, Menlo, monospace;



    letter-spacing: .07em;



  }



  .pd-hero-meta > span:first-child { display: flex; align-items: center; gap: 9px; }



  .pd-hero-meta > span:last-child { opacity: .55; }



  .pd-hero-meta i { width: 9px; height: 9px; border-radius: 50%; background: var(--orange); }







  .pd-parallax {



    position: absolute; z-index: -1;



    pointer-events: none;



    transition: transform 100ms linear;



  }



  .pd-parallax-one {



    top: 20%; right: 20%;



    width: 42px; height: 42px;



    border: 2px solid var(--orange); border-radius: 50%;



  }



  .pd-parallax-two {



    right: 5%; bottom: 19%;



    width: 29px; height: 29px;



    background: var(--lime);



    clip-path: polygon(50% 0, 62% 36%, 100% 50%, 62% 64%, 50% 100%, 38% 64%, 0 50%, 38% 36%);



  }







  .pd-hero-grid {



    position: relative; z-index: 1;



    display: grid;



    grid-template-columns: minmax(0, 1.35fr) minmax(250px, .65fr);



    align-items: center;



    gap: clamp(24px, 5vw, 75px);



    padding: clamp(55px, 8vw, 95px) 0 45px;



  }







  .pd-file-tag {



    display: flex; align-items: center; gap: 10px;



    margin-bottom: 20px;



    font: 800 10px ui-monospace, SFMono-Regular, Menlo, monospace;



    letter-spacing: .08em;



  }



  .pd-file-tag span:first-child {



    padding: 8px 11px;



    border: 1px solid var(--ink);



    border-radius: 99px;



  }



  .pd-file-tag span:last-child { color: var(--orange); }







  .pd-title {



    margin: 0;



    font-size: clamp(66px, 10.5vw, 145px);



    line-height: .83;



    letter-spacing: -.095em;



    font-weight: 900;



    overflow-wrap: anywhere;



  }



  .pd-title-dot { color: var(--orange); }



  .pd-title em {



    color: var(--orange);



    font-family: Georgia, serif;



    font-weight: 400;



    letter-spacing: -.08em;



  }



  .pd-title-manpower-simulator { font-size: clamp(55px, 8vw, 108px); }



  .pd-title-stranger-things { font-size: clamp(65px, 9.4vw, 128px); }







  .pd-hero-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 15px; margin-top: 32px; }



  .pd-pill {



    display: inline-block; padding: 13px 16px;



    background: var(--lime);



    border: 1px solid var(--ink);



    border-radius: 5px 19px 19px 19px;



    font: 800 10px ui-monospace, SFMono-Regular, Menlo, monospace;



    transform: rotate(-2deg);



  }



  .pd-caption { font: 10px ui-monospace, SFMono-Regular, Menlo, monospace; opacity: .7; }



  .pd-caption b { color: var(--orange); }







  .pd-hero-art {



    position: relative;



    min-height: 335px;



    display: grid; place-items: center;



    transform-style: preserve-3d;



    will-change: transform;



  }



  .pd-orbit { position: relative; width: min(100%, 310px); aspect-ratio: 1; display: grid; place-items: center; }



  .pd-orbit svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; animation: pd-spin 38s linear infinite; }



  .pd-orbit svg circle { fill: none; stroke: var(--ink); stroke-width: 1.3; stroke-dasharray: 4 7; }



  .pd-orbit svg circle:nth-child(2) { stroke-dasharray: none; }



  .pd-orbit svg path { fill: var(--accent); stroke: var(--ink); stroke-width: 1.5; }



  .pd-orbit-core {



    display: grid; place-items: center;



    width: 43%; aspect-ratio: 1;



    background: var(--accent);



    border: 1.5px solid var(--ink);



    border-radius: 44% 56% 54% 46% / 55% 43% 57% 45%;



    font-size: clamp(55px, 8vw, 85px);



    transform: rotate(-12deg);



    animation: pd-morph 5s ease-in-out infinite;



    box-shadow: 7px 7px 0 var(--ink);



  }







  .pd-sticker {



    position: absolute; z-index: 3;



    display: flex; flex-direction: column; align-items: center; justify-content: center;



    text-align: center; font: 900 9px ui-monospace, SFMono-Regular, Menlo, monospace;



  }



  .pd-sticker-orange {



    top: 2%; right: 0;



    width: 83px; height: 83px; gap: 5px;



    background: var(--orange); border: 1.5px solid var(--ink); border-radius: 50%;



    transform: rotate(10deg);



  }



  .pd-sticker-lilac {



    bottom: 6%; left: -4%;



    min-width: 120px; padding: 13px;



    background: var(--lilac); border: 1.5px solid var(--ink);



    border-radius: 4px 16px 4px 16px;



    font: italic 13px Georgia, serif; transform: rotate(-7deg);



  }



  .pd-big-number {



    position: absolute; right: 0; bottom: -4px;



    font-size: 78px; font-weight: 900; letter-spacing: -.1em; line-height: 1;



    opacity: .08; pointer-events: none;



  }



  .pd-cursor-hint {



    position: absolute; bottom: -15px; right: 3%;



    display: flex; align-items: center; gap: 7px;



    font: 800 9px ui-monospace, SFMono-Regular, Menlo, monospace; opacity: .6;



  }







  .pd-hero-bottom {



    position: relative; z-index: 1;



    min-height: 62px; border-top: 1px solid rgba(23,23,23,.23);



    font: 800 9px ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .06em;



  }



  .pd-hero-bottom > span { opacity: .65; }



  .pd-hero-bottom a { display: flex; align-items: center; gap: 9px; }



  .pd-hero-bottom a:hover { color: #B8420D; }







  .pd-showcase { padding: 83px 9% 76px; }



  .pd-section-head { align-items: end; margin-bottom: 38px; }



  .pd-kicker { display: block; font: 800 11px ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .1em; }



  .pd-section-head h2, .pd-quick-links h3, .pd-features-intro h2, .pd-ending-main h2 {



    margin: 20px 0 0; font-size: clamp(49px, 6.5vw, 84px);



    line-height: .9; letter-spacing: -.08em; font-weight: 900;



  }



  .pd-section-head h2 em, .pd-quick-links h3 em {



    color: var(--orange); font: italic 400 1em Georgia, serif;



  }



  .pd-handwritten { margin-bottom: 9px; font: italic 16px Georgia, serif; transform: rotate(-4deg); }







  .pd-preview-stage { position: relative; max-width: 1100px; margin: 0 auto; }



  .pd-preview-window {



    position: relative; z-index: 1;



    overflow: hidden; background: var(--sand);



    border: 1.5px solid var(--ink); border-radius: 10px;



    box-shadow: 11px 11px 0 var(--ink);



    transition: box-shadow .25s, transform .25s;



  }



  .pd-preview-window:hover { box-shadow: 15px 15px 0 var(--accent); transform: translateY(-3px); }



  .pd-browser-bar {



    min-height: 46px; padding: 0 15px;



    display: grid; grid-template-columns: 1fr 2fr 1fr; align-items: center; gap: 10px;



    background: #E9DFCE; border-bottom: 1.5px solid var(--ink);



    font: 10px ui-monospace, SFMono-Regular, Menlo, monospace;



  }



  .pd-browser-dots { display: flex; gap: 6px; }



  .pd-browser-dots i { width: 9px; height: 9px; border: 1px solid var(--ink); border-radius: 50%; background: var(--orange); }



  .pd-browser-dots i:nth-child(2) { background: var(--lime); }



  .pd-browser-dots i:nth-child(3) { background: var(--lilac); }



  .pd-browser-bar > span:nth-child(2) { justify-self: center; opacity: .8; }



  .pd-browser-status { display: flex; align-items: center; justify-self: end; gap: 6px; font-size: 9px; }



  .pd-browser-status i { width: 7px; height: 7px; border-radius: 50%; background: #487B43; }







  .pd-preview-body { min-height: 280px; display: grid; place-items: center; overflow: hidden; background: #E9DFCE; }



  .pd-preview-image { display: block; width: 100%; height: auto; max-height: 700px; object-fit: contain; object-position: top center; }



  .pd-art-cover {



    position: relative; isolation: isolate; overflow: hidden;



    width: 100%; min-height: clamp(300px, 42vw, 510px);



    padding: clamp(22px, 4vw, 48px);



    display: flex; flex-direction: column; justify-content: space-between;



  }



  .pd-art-kicker, .pd-art-bottom { display: flex; justify-content: space-between; gap: 12px; font: 900 10px ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .09em; }



  .pd-art-cover h3 { white-space: pre-line; font-size: clamp(54px, 9vw, 115px); line-height: .84; letter-spacing: -.09em; }



  .pd-art-symbol { position: absolute; z-index: -1; top: -8%; right: 5%; font: 400 clamp(230px, 38vw, 450px)/1 Georgia, serif; opacity: .65; transform: rotate(15deg); }



  .pd-art-bottom { align-items: end; }







  .pd-float-label {



    position: absolute; z-index: 3; padding: 12px 15px;



    background: var(--lime); border: 1.5px solid var(--ink);



    font: 900 10px ui-monospace, SFMono-Regular, Menlo, monospace;



  }



  .pd-label-left { top: 12%; left: -35px; transform: rotate(-7deg); }



  .pd-label-right { right: -23px; bottom: 14%; background: var(--lilac); transform: rotate(7deg); }



  .pd-tape {



    position: absolute; z-index: 2; top: -8px; left: 47%;



    width: 95px; height: 26px; background: rgba(229,255,79,.88);



    border: 1px solid rgba(23,23,23,.15); transform: rotate(-3deg);



    clip-path: polygon(0 0, 100% 0, 94% 100%, 5% 90%);



  }



  .pd-preview-caption { margin-top: 26px; font: 900 10px ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .07em; color: var(--muted); }







  .pd-quick-links {



    margin-top: 66px; padding: 28px 30px;



    border: 1.5px solid var(--ink); border-radius: 6px 25px 6px 6px;



    background: var(--lilac); gap: 28px;



  }



  .pd-quick-links h3 { font-size: clamp(34px, 4vw, 49px); }



  .pd-quick-actions { display: flex; flex-wrap: wrap; gap: 12px; justify-content: flex-end; }



  .pd-action {



    min-height: 50px; padding: 0 19px;



    display: inline-flex; align-items: center; justify-content: center; gap: 11px;



    border: 1.5px solid var(--ink); border-radius: 99px;



    font-size: 14px; font-weight: 800;



    transition: background .2s, transform .2s, box-shadow .2s;



  }



  .pd-action:hover { background: var(--lime); transform: translateY(-3px) rotate(-1deg); box-shadow: 3px 3px 0 var(--ink); }



  .pd-action-primary { background: var(--ink); color: var(--cream) !important; }



  .pd-action-primary:hover { background: var(--orange); color: var(--ink) !important; }



  .pd-no-live { font-size: 12px; font-weight: 800; }







  .pd-story {



    padding: 83px 11%;



    display: grid; grid-template-columns: minmax(150px, .55fr) minmax(0, 1.45fr);



    gap: clamp(35px, 8vw, 110px);



    border-top: 1px solid rgba(23,23,23,.18);



    background: radial-gradient(ellipse at 5% 100%, rgba(185,154,255,.18), transparent 38%), var(--cream);



  }



  .pd-doodle-star { margin: 42px 0 8px; color: var(--orange); font-size: 60px; }



  .pd-story-aside p { max-width: 200px; font: italic 23px/1.5 Georgia, serif; }



  .pd-aside-small { display: block; margin-top: 28px; font: 900 10px ui-monospace, SFMono-Regular, Menlo, monospace; opacity: .6; }



  .pd-story-main h2 { margin: 20px 0 0; color: var(--ink); font-size: clamp(28px, 3.6vw, 46px); line-height: 1.2; letter-spacing: -.055em; }



  .pd-story-cards { display: grid; grid-template-columns: 1fr 1fr; gap: 15px; margin-top: 33px; }



  .pd-story-card { position: relative; min-height: 215px; padding: 22px; overflow: hidden; border: 1.5px solid var(--ink); }



  .pd-challenge { background: #E9DFCE; border-radius: 4px 24px 4px 4px; }



  .pd-solution { background: var(--lime); border-radius: 24px 4px 4px 4px; transform: rotate(1deg); }



  .pd-card-no { display: block; font: 900 31px Georgia, serif; opacity: .3; }



  .pd-card-label { display: block; margin-top: 17px; font: 900 10px ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .06em; }



  .pd-story-card p { position: relative; z-index: 1; font-size: 15px; line-height: 1.7; }



  .pd-card-decoration { position: absolute; right: 10px; bottom: -25px; font-size: 80px; opacity: .12; }







  .pd-features {



    padding: 83px 9%;



    display: grid; grid-template-columns: minmax(230px, .75fr) minmax(0, 1.25fr);



    gap: clamp(35px, 8vw, 105px);



    background: var(--orange);



  }



  .pd-feature-star { margin-top: 40px; font-size: 76px; }



  .pd-features-intro h2 { font-size: clamp(45px, 5.7vw, 76px); }



  .pd-features-intro h2 em { font: italic 400 1em Georgia, serif; }



  .pd-features-intro > p { max-width: 250px; font-size: 16px; line-height: 1.7; }



  .pd-list-head { padding-bottom: 15px; border-bottom: 1.5px solid var(--ink); font: 900 10px ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .06em; }



  .pd-feature-row {



    display: grid; grid-template-columns: 35px 1fr 28px; align-items: center; gap: 12px;



    padding: 20px 0; border-bottom: 1px solid rgba(23,23,23,.45);



    font-size: 16px; font-weight: 700; transition: padding .2s, background .2s;



  }



  .pd-feature-row:hover { padding-left: 10px; padding-right: 10px; background: rgba(248,241,229,.24); }



  .pd-feature-no { font: 900 11px ui-monospace, SFMono-Regular, Menlo, monospace; opacity: .65; }



  .pd-feature-icon { justify-self: end; font-size: 24px; transition: transform .2s; }



  .pd-feature-row:hover .pd-feature-icon { transform: rotate(25deg) scale(1.2); }







  .pd-tech { position: relative; overflow: visible; padding: 83px 9%; background: var(--ink); color: var(--cream); }



  .pd-tech-inner { position: relative; z-index: 1; max-width: 920px; }



  .pd-page .pd-tech-inner h2 { color: var(--cream); margin: 25px 0 15px; font-size: clamp(59px, 8vw, 104px); line-height: .85; letter-spacing: -.09em; }



  .pd-tech-inner h2 em { color: var(--lime); font: italic 400 1em Georgia, serif; }



  .pd-tech-inner > p { font-size: 16px; color: #D7CBB9; margin: 20px 0 32px; }



  .pd-tech-deco { position: absolute; top: 15px; right: 8%; font-size: 140px; color: var(--lilac); opacity: .13; pointer-events: none; }







  .pd-tech-list { display: flex; flex-wrap: wrap; gap: 13px; position: relative; z-index: 4; }



  .pd-tech-chip {



    position: relative; display: inline-flex; align-items: center; gap: 10px;



    min-height: 47px; padding: 10px 13px;



    border: 1px solid #81786B; border-radius: 99px;



    background: #302C27; color: var(--cream);



    font-size: 14px; font-weight: 700;



    cursor: pointer; outline-offset: 4px;



    transition: background .2s, color .2s, transform .2s, border-color .2s;



  }



  .pd-tech-chip:hover, .pd-tech-chip:focus-visible, .pd-tech-chip.is-open {



    background: var(--lime); color: var(--ink); border-color: var(--lime);



    transform: translateY(-3px) rotate(-1deg);



  }



  .pd-chip-dot { width: 8px; height: 8px; flex: 0 0 auto; border-radius: 50%; background: var(--orange); }



  .pd-chip-1 .pd-chip-dot { background: var(--lilac); }



  .pd-chip-2 .pd-chip-dot { background: var(--lime); }



  .pd-chip-3 .pd-chip-dot { background: #E9DFCE; }



  .pd-chip-info { display: grid; place-items: center; width: 17px; height: 17px; border: 1px solid currentColor; border-radius: 50%; font: italic 12px Georgia, serif; opacity: .7; }







  .pd-tooltip {



    position: absolute; z-index: 20; left: 50%; bottom: calc(100% + 13px);



    width: min(260px, 75vw); padding: 16px 17px;



    display: flex; flex-direction: column; gap: 8px;



    color: var(--ink); background: var(--lilac);



    border: 1.5px solid var(--ink); border-radius: 13px 13px 13px 3px;



    box-shadow: 4px 4px 0 var(--cream);



    white-space: normal; text-align: left;



    transform: translateX(-50%);



    animation: pd-pop .18s ease-out both;



    font-size: 13px; line-height: 1.55; font-weight: 500;



  }



  .pd-tooltip strong { font-size: 14px; font-weight: 900; }



  .pd-tooltip > i { position: absolute; bottom: -7px; left: calc(50% - 6px); width: 12px; height: 12px; background: var(--lilac); border-right: 1.5px solid var(--ink); border-bottom: 1.5px solid var(--ink); transform: rotate(45deg); }







  .pd-tech-foot { margin-top: 43px; padding-top: 19px; border-top: 1px solid #655D53; font: 900 10px ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .08em; }



  .pd-tech-foot svg:last-child { color: var(--orange); }







  .pd-ending { padding: 28px 6% 24px; background: var(--lilac); }



  .pd-ending-top, .pd-ending-bottom { font: 900 10px ui-monospace, SFMono-Regular, Menlo, monospace; letter-spacing: .06em; }



  .pd-ending-top { padding-bottom: 18px; border-bottom: 1px solid rgba(23,23,23,.4); }



  .pd-ending-main { display: grid; grid-template-columns: 1fr minmax(260px, .8fr); align-items: center; gap: 38px; padding: 42px 0; }



  .pd-ending-main h2 { font-size: clamp(52px, 6.5vw, 80px); }



  .pd-ending-main h2 em { color: var(--orange); font: italic 400 1em Georgia, serif; }







  .pd-next-card {



    position: relative; overflow: hidden; min-height: 195px; padding: 22px;



    display: flex; flex-direction: column; justify-content: space-between; gap: 18px;



    text-align: left; cursor: pointer;



    background: var(--next-accent); border: 1.5px solid var(--ink);



    border-radius: 5px 5px 30px 5px;



    transition: transform .25s, box-shadow .25s;



  }



  .pd-next-card:hover { transform: rotate(-1.5deg) translateY(-4px); box-shadow: 7px 7px 0 var(--ink); }



  .pd-next-kicker, .pd-next-bottom { position: relative; z-index: 1; display: flex; justify-content: space-between; align-items: center; gap: 10px; font: 900 10px ui-monospace, SFMono-Regular, Menlo, monospace; }



  .pd-next-title { position: relative; z-index: 1; font-size: clamp(30px, 3.5vw, 43px); font-weight: 900; line-height: 1; letter-spacing: -.07em; }



  .pd-next-symbol { position: absolute; right: 10px; top: 15px; font-size: 100px; opacity: .15; }







  .pd-ending-bottom { padding-top: 19px; border-top: 1px solid rgba(23,23,23,.4); flex-wrap: wrap; }



  .pd-ending-bottom a, .pd-ending-bottom button { display: inline-flex; align-items: center; gap: 9px; }



  .pd-ending-bottom button { padding: 0; border: 0; background: transparent; cursor: pointer; font-weight: 900; }



  .pd-ending-bottom a:hover, .pd-ending-bottom button:hover { text-decoration: underline; }







  .pd-missing { min-height: 80vh; padding: 10%; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 25px; }



  .pd-missing > span { font: 900 12px ui-monospace, monospace; color: var(--orange); }



  .pd-missing h1 { max-width: 700px; margin: 0; font-size: clamp(48px, 8vw, 95px); line-height: .95; letter-spacing: -.08em; }



  @keyframes pd-spin { to { transform: rotate(360deg); } }



  @keyframes pd-morph {



    0%, 100% { border-radius: 44% 56% 54% 46% / 55% 43% 57% 45%; }



    50% { border-radius: 57% 43% 42% 58% / 44% 58% 42% 56%; }



  }



  @keyframes pd-pop {



    from { opacity: 0; transform: translate(-50%, 6px) scale(.96); }



    to { opacity: 1; transform: translate(-50%, 0) scale(1); }



  }







  @media (prefers-reduced-motion: reduce) {



    .pd-page *, .pd-page *::before, .pd-page *::after {



      animation: none !important; transition-duration: .01ms !important;



      scroll-behavior: auto !important;



    }



  }







  @media (max-width: 760px) {



    .pd-nav { min-height: 64px; padding: 0 5%; font-size: 9px; }



    .pd-wordmark { font-size: 16px; }



    .pd-hero { padding: 25px 5% 0; }



    .pd-hero-meta { font-size: 9px; }



    .pd-hero-meta > span:last-child { display: none; }



    .pd-hero-grid { grid-template-columns: 1fr; gap: 8px; padding: 55px 0 42px; }



    .pd-title { font-size: clamp(65px, 14vw, 105px); }



    .pd-title-manpower-simulator { font-size: clamp(52px, 11vw, 82px); }



    .pd-title-stranger-things { font-size: clamp(62px, 13vw, 98px); }



    .pd-hero-art { min-height: 300px; }



    .pd-orbit { width: 260px; }



    .pd-sticker-orange { right: 12%; }



    .pd-sticker-lilac { left: 10%; }



    .pd-cursor-hint { right: 10%; }



    .pd-hero-bottom { font-size: 8px; }



    .pd-showcase { padding: 62px 7%; }



    .pd-label-left { left: -14px; }



    .pd-label-right { right: -9px; }



    .pd-quick-links { align-items: flex-start; flex-direction: column; padding: 24px; }



    .pd-quick-actions { justify-content: flex-start; }



    .pd-story { padding: 62px 7%; grid-template-columns: 1fr; gap: 28px; }



    .pd-doodle-star { margin: 25px 0 0; }



    .pd-features { padding: 62px 7%; grid-template-columns: 1fr; gap: 35px; }



    .pd-feature-star { margin-top: 25px; }



    .pd-tech { padding: 62px 7%; }



    .pd-tech-deco { right: 0; font-size: 90px; }



    .pd-ending { padding: 25px 5% 20px; }



    .pd-ending-main { grid-template-columns: 1fr; gap: 30px; }



    .pd-next-card { min-height: 165px; }



  }







  @media (max-width: 460px) {



    .pd-nav { gap: 8px; font-size: 8px; }



    .pd-back { gap: 5px; }



    .pd-back-icon { width: 29px; height: 29px; }



    .pd-wordmark { font-size: 13px; }



    .pd-count { font-size: 8px; }



    .pd-handwritten { max-width: 115px; text-align: right; font-size: 13px; }



    .pd-section-head h2, .pd-features-intro h2 { font-size: 56px; }



    .pd-story-cards { grid-template-columns: 1fr; }



    .pd-story-card { min-height: 175px; }



    .pd-browser-bar { grid-template-columns: 1fr 2fr; }



    .pd-browser-status { display: none; }



    .pd-preview-body { min-height: 200px; }



    .pd-art-cover { min-height: 290px; }



    .pd-preview-caption { align-items: flex-start; font-size: 9px; }



    .pd-quick-actions { width: 100%; flex-direction: column; align-items: stretch; }



    .pd-action { width: 100%; }



    .pd-tech-chip { font-size: 13px; min-height: 45px; }



    .pd-tooltip { left: 0; transform: none; }



    .pd-tooltip > i { left: 25px; }



    @keyframes pd-pop {



      from { opacity: 0; transform: translateY(6px) scale(.96); }



      to { opacity: 1; transform: translateY(0) scale(1); }



    }



    .pd-ending-top, .pd-ending-bottom { font-size: 8px; }



  }



`;
