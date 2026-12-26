import ViewportVideo from './ViewportVideo.jsx';
import Footer from './Footer.jsx';
import '../styles/cinematic-realism.css';
import { pickFilm } from '../lib/filmSource.js';
import film from '../assets/Cinematic Realism/videos/Cinematic Realism.mp4';
import filmLight from '../assets/mobile/Cinematic Realism/videos/Cinematic Realism.mp4';
import poster from '../assets/Cinematic Realism/poster.optimized.webp';
import storyGate from '../assets/Cinematic Realism/videos/story-gate.mp4';
import storyAttendant from '../assets/Cinematic Realism/videos/story-attendant.mp4';
import storyCabin from '../assets/Cinematic Realism/videos/story-cabin.mp4';
import speakerStage from '../assets/Cinematic Realism/videos/speaker-stage.mp4';
import speakerCourtyard from '../assets/Cinematic Realism/videos/speaker-courtyard.mp4';
import hugArrive from '../assets/Cinematic Realism/hug-arrive.optimized.webp';
import hugReach from '../assets/Cinematic Realism/hug-reach.optimized.webp';
import hugEmbrace from '../assets/Cinematic Realism/hug-embrace.optimized.webp';
import presenterCar from '../assets/Cinematic Realism/videos/presenter-car.mp4';
import presenterStudio from '../assets/Cinematic Realism/videos/presenter-studio.mp4';
import presenterField from '../assets/Cinematic Realism/videos/presenter-field.mp4';
import presenterDriver from '../assets/Cinematic Realism/presenter-driver.optimized.webp';
import presenterDesk from '../assets/Cinematic Realism/presenter-desk.optimized.webp';
import presenterGarden from '../assets/Cinematic Realism/presenter-garden.optimized.webp';
import presenterPodcast from '../assets/Cinematic Realism/presenter-podcast.optimized.webp';
import presenterCoat from '../assets/Cinematic Realism/presenter-coat.optimized.webp';
import presenterWagon from '../assets/Cinematic Realism/presenter-wagon.optimized.webp';
import lifeKiss from '../assets/Cinematic Realism/videos/life-kiss.mp4';
import lifeCar from '../assets/Cinematic Realism/videos/life-car.mp4';
import lifeToast from '../assets/Cinematic Realism/videos/life-toast.mp4';
import lifeWalk from '../assets/Cinematic Realism/videos/life-walk.mp4';
import lifeCuddle from '../assets/Cinematic Realism/videos/life-cuddle.mp4';
import animalYawn from '../assets/Cinematic Realism/videos/animal-yawn.mp4';
import animalGrass from '../assets/Cinematic Realism/videos/animal-grass.mp4';
import animalWarm from '../assets/Cinematic Realism/videos/animal-warm.mp4';
import animalClinic from '../assets/Cinematic Realism/videos/animal-clinic.mp4';
import animalGinger from '../assets/Cinematic Realism/videos/animal-ginger.mp4';

// Shares the Unreal case study's unreal-* layout classes, so both pages stay in step on every screen size.
function Media({ label, image, videoSrc }) {
  return (
    <figure className={`unreal-media${videoSrc ? ' unreal-media--portrait' : ''}`} aria-label={label}>
      <div className={`unreal-media-frame ${videoSrc ? 'unreal-media-frame--video' : 'unreal-media-frame--image'}`}>
        {image && <img src={image} alt={label} width="800" height="1000" loading="lazy" decoding="async" />}
        {videoSrc && (
          <ViewportVideo muted data-audio-disabled src={videoSrc} title={label} autoPlay controls loop playsInline />
        )}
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

export default function CinematicRealismCaseStudy() {
  return (
    <main className="wrap detail open unreal-case-study realism-case-study" id="project">
      <a className="back" href="#/portfolio">← All projects</a>

      <div className="unreal-intro">
        <div>
          <div className="eyebrow">Selected project / AI film</div>
          <h1>Cinematic<br />realism</h1>
        </div>
        <div className="unreal-intro-copy">
          <p className="unreal-summary">
            Realistic people, places and animals, brought together in a one-minute film made with AI.
          </p>
          <p>
            Four kinds of realistic footage share the film: cinematic stories, AI presenters, everyday life and animals.
          </p>
          <dl className="unreal-meta">
            <div><dt>Project type</dt><dd>Film made with AI</dd></div>
            <div><dt>Tools</dt><dd>GPT + Claude + Higgsfield + HeyGen + ElevenLabs</dd></div>
            <div><dt>Format</dt><dd>1:01 film<br />1920 × 1080</dd></div>
          </dl>
        </div>
      </div>

      <section className="unreal-hero">
        <div className="unreal-labels">
          <span>01 / Final film</span>
          <span>Final cut · 1:01</span>
        </div>
        <figure className="unreal-media unreal-media--wide" aria-label="Final film">
          <div className="unreal-media-frame unreal-media-frame--video">
            <ViewportVideo muted src={pickFilm(film, filmLight)} poster={poster} title="Cinematic realism / final film" autoPlay controls loop playsInline />
          </div>
        </figure>
        <div className="unreal-caption">
          <h2>A wall of faces.</h2>
          <p>
            The film opens on nine faces, fills the screen with more, then moves through its four subjects before pulling back to show everything at once.
          </p>
        </div>
      </section>

      <StorySection
        number="02"
        topic="Cinematic storytelling"
        title={<>One traveller.<br />A story in three shots.</>}
        text="A late arrival crosses the terminal with her cat, meets the attendant at the gate and settles into a long conversation above the clouds. Her coat, scarf and grey hair carry from one location to the next, so separate shots read as one journey."
      >
        <div className="unreal-trio">
          <Media label="Terminal / a late arrival" videoSrc={storyGate} />
          <Media label="Gate / the attendant’s reaction" videoSrc={storyAttendant} />
          <Media label="Cabin / a conversation in the air" videoSrc={storyCabin} />
        </div>
      </StorySection>

      <StorySection
        number="03"
        topic="Character consistency"
        title={<>Same man.<br />Different light.</>}
        text="Focused light on a dark stage, then soft daylight in a courtyard. His face, hair and collared jacket stay recognizable while the background, light and mood change around him."
      >
        <div className="unreal-pair">
          <Media label="Dark stage / hard light on the face" videoSrc={speakerStage} />
          <Media label="Quiet courtyard / soft daylight" videoSrc={speakerCourtyard} />
        </div>
      </StorySection>

      <StorySection
        number="04"
        topic="Performance"
        title={<>A small moment,<br />from start to finish.</>}
        text="A mother walks in, her son looks up and the two meet in the middle of the room. The scene depends on body language, with low sun through the window holding the frame together."
      >
        <div className="unreal-trio">
          <Media label="She walks in" image={hugArrive} />
          <Media label="He gets up" image={hugReach} />
          <Media label="They meet" image={hugEmbrace} />
        </div>
      </StorySection>

      <StorySection
        number="05"
        topic="AI presenters"
        title={<>Nine presenters.<br />Nine performances.</>}
        text="The settings range from car seats and a podcast studio to a laboratory and open fields. Hand gestures, blinks and pauses matter as much as the face, because a talking head has nothing else to hide behind. The talking-head videos were made with HeyGen."
      >
        <div className="unreal-trio">
          <Media label="In the car / natural hand gestures" videoSrc={presenterCar} />
          <Media label="Podcast studio / warm practical light" videoSrc={presenterStudio} />
          <Media label="Open field / soft daylight" videoSrc={presenterField} />
        </div>
        <div className="realism-presenters">
          <Media label="Driver’s seat" image={presenterDriver} />
          <Media label="Laboratory" image={presenterDesk} />
          <Media label="Under the tree" image={presenterGarden} />
          <Media label="Studio guest" image={presenterPodcast} />
          <Media label="Parked car" image={presenterCoat} />
          <Media label="Country road" image={presenterWagon} />
        </div>
      </StorySection>

      <StorySection
        number="06"
        topic="Lifestyle & UGC"
        title={<>As if someone<br />picked up a phone.</>}
        text="Everyday footage works when it feels unplanned. Close framing, uneven light and honest reactions give these clips the look of something recorded by a friend."
      >
        <div className="unreal-pair">
          <Media label="A kiss nobody asked for" videoSrc={lifeKiss} />
          <Media label="Selfie video / talking to a friend" videoSrc={lifeCar} />
        </div>
        <div className="unreal-trio realism-second-row">
          <Media label="A toast / candlelight and glass" videoSrc={lifeToast} />
          <Media label="A walk / dappled light" videoSrc={lifeWalk} />
          <Media label="A cuddle / two subjects in contact" videoSrc={lifeCuddle} />
        </div>
      </StorySection>

      <StorySection
        number="07"
        topic="Animals & environments"
        title={<>Fur, whiskers<br />and the last light of day.</>}
        text="Animals test realism in the small things: how fur catches the light, how weight shifts with each step and how the setting falls on the body. The settings move from a soft blanket and a sunlit sofa to tall grass, a clinic and a bright kitchen."
      >
        <div className="unreal-trio">
          <Media label="Soft blanket / a slow, wide yawn" videoSrc={animalYawn} />
          <Media label="Tall grass / a slow walk outdoors" videoSrc={animalGrass} />
          <Media label="Sofa / fur in golden evening light" videoSrc={animalWarm} />
        </div>
        <div className="unreal-pair realism-second-row">
          <Media label="Clinic / a calm patient on the table" videoSrc={animalClinic} />
          <Media label="Kitchen / color and natural movement" videoSrc={animalGinger} />
        </div>
      </StorySection>

      <section className="unreal-notes">
        <div>
          <div className="eyebrow">Production notes</div>
          <h2>Made with AI.<br />Directed as a film.</h2>
        </div>
        <div className="unreal-notes-copy">
          <p>
            The film was made with AI. The work brings together visual storytelling, character consistency, editing, motion graphics, narration and sound.
          </p>
          <p>
            HeyGen was used for the realistic talking-head videos and Higgsfield for videos in a specific style.
          </p>
          <p>Project film: Shayan Khan</p>
        </div>
      </section>

      <div className="detail-end">
        <a href="#/portfolio">← Back to all projects</a>
      </div>
      <Footer><span>AI film / Cinematic realism</span></Footer>
    </main>
  );
}
