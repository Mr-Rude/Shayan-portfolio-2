import ViewportVideo from './ViewportVideo.jsx';
import Footer from './Footer.jsx';
import '../styles/motion-graphics.css';
import { pickFilm } from '../lib/filmSource.js';
import film from '../assets/Motion Graphics/videos/Motion Graphics.mp4';
import filmLight from '../assets/mobile/Motion Graphics/videos/Motion Graphics.mp4';
import poster from '../assets/Motion Graphics/poster.optimized.webp';
import counterCrowd from '../assets/Motion Graphics/videos/counter-crowd.mp4';
import counterOffice from '../assets/Motion Graphics/videos/counter-office.mp4';
import counterHug from '../assets/Motion Graphics/videos/counter-hug.mp4';
import moodNight from '../assets/Motion Graphics/videos/mood-night.mp4';
import moodMorning from '../assets/Motion Graphics/videos/mood-morning.mp4';
import moodMap from '../assets/Motion Graphics/videos/mood-map.mp4';
import boardWeek from '../assets/Motion Graphics/videos/board-week.mp4';
import boardTimeline from '../assets/Motion Graphics/videos/board-timeline.mp4';
import mixedCovers from '../assets/Motion Graphics/videos/mixed-covers.mp4';
import mixedKitchen from '../assets/Motion Graphics/videos/mixed-kitchen.mp4';
import mixedSplit from '../assets/Motion Graphics/videos/mixed-split.mp4';
import liquidDrop from '../assets/Motion Graphics/videos/liquid-drop.mp4';
import liquidGold from '../assets/Motion Graphics/videos/liquid-gold.mp4';
import liquidWater from '../assets/Motion Graphics/videos/liquid-water.mp4';
import liquidPipe from '../assets/Motion Graphics/videos/liquid-pipe.mp4';
import typeBounce from '../assets/Motion Graphics/videos/type-bounce.mp4';
import typeMelt from '../assets/Motion Graphics/videos/type-melt.mp4';
import typeCount from '../assets/Motion Graphics/videos/type-count.mp4';
import typeSlam from '../assets/Motion Graphics/videos/type-slam.mp4';

// Shares the unreal-* layout classes with the other case studies. shape: 'portrait' (9:16), 'wide' (16:9) or 'board' (4:3).
function Media({ label, videoSrc, shape = 'portrait' }) {
  return (
    <figure className={`unreal-media unreal-media--${shape}`} aria-label={label}>
      <div className="unreal-media-frame unreal-media-frame--video">
        <ViewportVideo muted data-audio-disabled src={videoSrc} title={label} autoPlay controls loop playsInline />
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function StorySection({ number, topic, title, text, children }) {
  return (
    <section className="unreal-section">
      <div className="unreal-section-copy">
        <div className="eyebrow">{number} / {topic}</div>
        <h2>{title}</h2>
        <p>{text}</p>
      </div>
      {children}
    </section>
  );
}

export default function MotionGraphicsCaseStudy() {
  return (
    <main className="wrap detail open unreal-case-study motion-case-study" id="project">
      <a className="back" href="#/portfolio">← All projects</a>

      <div className="unreal-intro">
        <div>
          <div className="eyebrow">Selected project / AI film</div>
          <h1>Motion<br />graphics</h1>
        </div>
        <div className="unreal-intro-copy">
          <p className="unreal-summary">
            Animated type, flat characters and mixed media, cut to the beat in a one-minute film made with AI.
          </p>
          <p>
            Big 3D words set the rhythm. The videos around them move between cartoons, whiteboard drawings, live-action style scenes and liquid close-ups.
          </p>
          <dl className="unreal-meta">
            <div><dt>Project type</dt><dd>AI motion graphics</dd></div>
            <div><dt>Tools</dt><dd>GPT + Claude + Higgsfield + ElevenLabs</dd></div>
            <div><dt>Format</dt><dd>0:58 film<br />1920 × 1080, 60 fps</dd></div>
          </dl>
        </div>
      </div>

      <section className="unreal-hero">
        <div className="unreal-labels">
          <span>01 / Final film</span>
          <span>Final cut · 0:58</span>
        </div>
        <figure className="unreal-media unreal-media--wide" aria-label="Final film">
          <div className="unreal-media-frame unreal-media-frame--video">
            <ViewportVideo muted src={pickFilm(film, filmLight)} poster={poster} title="Motion graphics and mixed media / final film" autoPlay controls loop playsInline />
          </div>
        </figure>
        <div className="unreal-caption">
          <h2>Everything lands on the beat.</h2>
          <p>
            Bounce, spin, drop, swing, melt and slam. Each word moves the way it sounds, then hands the screen to a set of videos that share the idea.
          </p>
        </div>
      </section>

      <StorySection
        number="02"
        topic="Motion graphics"
        title={<>A number changes.<br />So does the mood.</>}
        text="The characters are flat shapes with simple faces, so small changes carry the story. A counter rolls above someone’s head, an expression drops, and the viewer understands before anyone explains it."
      >
        <div className="unreal-trio">
          <Media label="Street / counters settle over the crowd" videoSrc={counterCrowd} />
          <Media label="Office / one number stands out" videoSrc={counterOffice} />
          <Media label="Hug / a heart replaces the number" videoSrc={counterHug} />
        </div>
      </StorySection>

      <StorySection
        number="03"
        topic="Flat design & light"
        title={<>Simple shapes.<br />A full range of light.</>}
        text="The same character wakes in cold moonlight and stands in a warm morning. Thin rim lights and soft gradients give the flat drawings depth, and a map can dissolve straight into a dinner table without breaking the style."
      >
        <div className="unreal-trio">
          <Media label="Night / one beam of blue light" videoSrc={moodNight} />
          <Media label="Morning / warm light through the blinds" videoSrc={moodMorning} />
          <Media label="Map to table / a dissolve in one palette" videoSrc={moodMap} />
        </div>
      </StorySection>

      <StorySection
        number="04"
        topic="Whiteboard & explainer"
        title={<>The cursor<br />leads the eye.</>}
        text="Explainer animation is about order. A cursor places each picture, arrow and label one at a time on an empty board, so there is only ever one new thing to look at."
      >
        <div className="unreal-material-grid">
          <Media shape="board" label="Before and after / an arrow joins two moments" videoSrc={boardWeek} />
          <Media shape="board" label="Timeline / drawn, circled, illustrated" videoSrc={boardTimeline} />
        </div>
      </StorySection>

      <StorySection
        number="05"
        topic="Mixed media & effects"
        title={<>Real places.<br />Unreal moments.</>}
        text="These scenes start from something that looks filmed and add one thing a camera could not catch: covers that fly off together, a dripping character in an ordinary kitchen, or two lives running side by side."
      >
        <div className="unreal-trio">
          <Media label="Garden / the covers fly off" videoSrc={mixedCovers} />
          <Media label="Kitchen / an animated character in a real setting" videoSrc={mixedKitchen} />
          <Media label="Split screen / two scenes, one rhythm" videoSrc={mixedSplit} />
        </div>
      </StorySection>

      <StorySection
        number="06"
        topic="Liquid, glass & scale"
        title={<>From one drop<br />to a world inside it.</>}
        text="Close-ups turn material into movement. A drop falls into a dish and the next shot is inside it. Gold light travels through glass, beads sink through water and a blocked tube clears in one continuous fall."
      >
        <div className="unreal-pair">
          <Media label="Glass dropper / a cut into the drop" videoSrc={liquidDrop} />
          <Media label="Amber glass / light in motion" videoSrc={liquidGold} />
        </div>
        <div className="unreal-pair motion-second-row">
          <Media label="Water / beads break the surface" videoSrc={liquidWater} />
          <Media label="Clear tube / a visual metaphor for flow" videoSrc={liquidPipe} />
        </div>
      </StorySection>

      <StorySection
        number="07"
        topic="Type in motion"
        title={<>Words that act out<br />what they say.</>}
        text="The letters are solid 3D shapes with their own weight. Bounce springs up letter by letter, Melt starts to drip, Slam hits the floor, and the countdown pulls every video into the word Go."
      >
        <div className="unreal-material-grid">
          <Media shape="wide" label="Bounce / letters with spring" videoSrc={typeBounce} />
          <Media shape="wide" label="Melt / type that turns to liquid" videoSrc={typeMelt} />
          <Media shape="wide" label="Countdown / three, two, one, go" videoSrc={typeCount} />
          <Media shape="wide" label="Slam / a hard landing" videoSrc={typeSlam} />
        </div>
      </StorySection>

      <section className="unreal-notes">
        <div>
          <div className="eyebrow">Production notes</div>
          <h2>Many styles.<br />One steady rhythm.</h2>
        </div>
        <div className="unreal-notes-copy">
          <p>
            This film was made with AI tools. The work brings together character animation, explainer graphics, visual effects, 3D type, narration and sound.
          </p>
          <p>Project film: Shayan Khan</p>
        </div>
      </section>

      <div className="detail-end">
        <a href="#/portfolio">← Back to all projects</a>
      </div>
      <Footer><span>AI film / Motion graphics</span></Footer>
    </main>
  );
}
