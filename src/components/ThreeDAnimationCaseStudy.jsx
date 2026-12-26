import ViewportVideo from './ViewportVideo.jsx';
import Footer from './Footer.jsx';
import '../styles/cinematic-realism.css';
import { pickFilm } from '../lib/filmSource.js';
import film from '../assets/3D Animation/videos/3D Animation and CGI.mp4';
import filmLight from '../assets/mobile/3D Animation/videos/3D Animation and CGI.mp4';
import poster from '../assets/3D Animation/poster.optimized.webp';
import amberFace from '../assets/3D Animation/videos/amber-face.mp4';
import amberDesk from '../assets/3D Animation/videos/amber-desk.mp4';
import amberNight from '../assets/3D Animation/videos/amber-night.mp4';
import heroCouch from '../assets/3D Animation/videos/hero-couch.mp4';
import heroWin from '../assets/3D Animation/videos/hero-win.mp4';
import dialogueInvite from '../assets/3D Animation/videos/dialogue-invite.mp4';
import dialogueReveal from '../assets/3D Animation/videos/dialogue-reveal.mp4';
import castPineapple from '../assets/3D Animation/videos/cast-pineapple.mp4';
import castHerb from '../assets/3D Animation/videos/cast-herb.mp4';
import castMascot from '../assets/3D Animation/videos/cast-mascot.mp4';
import castSkeleton from '../assets/3D Animation/videos/cast-skeleton.mp4';
import castDuo from '../assets/3D Animation/videos/cast-duo.mp4';
import catBirthday from '../assets/3D Animation/videos/cat-birthday.mp4';
import catSofa from '../assets/3D Animation/videos/cat-sofa.mp4';
import catSill from '../assets/3D Animation/videos/cat-sill.mp4';
import catBow from '../assets/3D Animation/videos/cat-bow.mp4';
import catHug from '../assets/3D Animation/videos/cat-hug.mp4';
import toyClear from '../assets/3D Animation/videos/toy-clear.mp4';
import toyBike from '../assets/3D Animation/videos/toy-bike.mp4';
import toySleep from '../assets/3D Animation/videos/toy-sleep.mp4';
import toyHug from '../assets/3D Animation/videos/toy-hug.mp4';
import toyWorry from '../assets/3D Animation/videos/toy-worry.mp4';
import vizFlythrough from '../assets/3D Animation/videos/viz-flythrough.mp4';
import vizKidneys from '../assets/3D Animation/videos/viz-kidneys.mp4';
import vizBody from '../assets/3D Animation/videos/viz-body.mp4';
import vizHeart from '../assets/3D Animation/videos/viz-heart.mp4';
import vizParticles from '../assets/3D Animation/videos/viz-particles.mp4';

// Shares the layout of the Cinematic Realism page (unreal-* classes plus realism-case-study), so the AI film pages match.
function Media({ label, image, videoSrc, audioEnabled = false }) {
  return (
    <figure className={`unreal-media${videoSrc ? ' unreal-media--portrait' : ''}`} aria-label={label}>
      <div className={`unreal-media-frame ${videoSrc ? 'unreal-media-frame--video' : 'unreal-media-frame--image'}`}>
        {image && <img src={image} alt={label} loading="lazy" decoding="async" />}
        {videoSrc && (
          <ViewportVideo muted data-audio-disabled={!audioEnabled || undefined} src={videoSrc} title={label} autoPlay controls loop playsInline />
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

export default function ThreeDAnimationCaseStudy() {
  return (
    <main className="wrap detail open unreal-case-study realism-case-study" id="project">
      <a className="back" href="#/portfolio">← All projects</a>

      <div className="unreal-intro">
        <div>
          <div className="eyebrow">Selected project / AI film</div>
          <h1>3D animation<br />&amp; CGI</h1>
        </div>
        <div className="unreal-intro-copy">
          <p className="unreal-summary">
            A cast of animated characters, a world built from toy bricks and a journey inside the body, all made with generative AI.
          </p>
          <p>
            The film moves through three kinds of 3D work: character animation, LEGO and toy animation, and realistic 3D visualization.
          </p>
          <dl className="unreal-meta">
            <div><dt>Project type</dt><dd>AI-generated film</dd></div>
            <div><dt>Tools</dt><dd>GPT + Claude + Higgsfield + ElevenLabs</dd></div>
            <div><dt>Format</dt><dd>1:32 film<br />1920 × 1080</dd></div>
          </dl>
        </div>
      </div>

      <section className="unreal-hero">
        <div className="unreal-labels">
          <span>01 / Final film</span>
          <span>Final cut · 1:32</span>
        </div>
        <figure className="unreal-media unreal-media--wide" aria-label="Final film">
          <div className="unreal-media-frame unreal-media-frame--video">
            <ViewportVideo muted src={pickFilm(film, filmLight)} poster={poster} title="3D animation and CGI / final film" autoPlay controls loop playsInline />
          </div>
        </figure>
        <div className="unreal-caption">
          <h2>Soft fur. Solid brick.</h2>
          <p>
            The film opens on a turning ring of characters, gives each style its own chapter and closes on a wall that brings the whole cast together.
          </p>
        </div>
      </section>

      <StorySection
        number="02"
        topic="Materials & light"
        title={<>Light goes in.<br />A warm glow comes out.</>}
        text="Her skin is translucent, somewhere between amber and jelly, so the light around her does half the work. Sun through a window warms the edges, a bright kitchen shows the gloss, and at night the glow drops to a few soft highlights. The curls and face stay the same in every room."
      >
        <div className="unreal-trio">
          <Media label="Close-up / light inside the skin" videoSrc={amberFace} />
          <Media label="Kitchen / gloss in daylight" videoSrc={amberDesk} />
          <Media label="Night / a quieter glow" videoSrc={amberNight} />
        </div>
      </StorySection>

      <StorySection
        number="03"
        topic="Character & scale"
        title={<>A gooey hero.<br />A very small doctor.</>}
        text="Two characters with opposite proportions share the frame. The hero is heavy, wet and slow to move, while the doctor stands upright in a clean white coat. Seeing them together makes the difference in size part of the joke, and the hero’s posture carries the change from defeat to celebration."
      >
        <div className="unreal-pair">
          <Media label="On the couch / weight and exhaustion" videoSrc={heroCouch} />
          <Media label="On his feet / the mood turns" videoSrc={heroWin} />
        </div>
      </StorySection>

      <StorySection
        number="04"
        topic="Dialogue & performance"
        title={<>The joke lives<br />in the reactions.</>}
        text="Three friends, one wedding invitation and a missing plus one. The scene is cut like a small comedy: a line, a look, then the reply. Raised eyebrows, a held stare and a late grin tell you who is teasing whom. These two clips keep their original voices."
      >
        <div className="unreal-pair">
          <Media label="The invitation / a line and a look" videoSrc={dialogueInvite} audioEnabled />
          <Media label="The plus one / the reaction shot" videoSrc={dialogueReveal} audioEnabled />
        </div>
      </StorySection>

      <StorySection
        number="05"
        topic="Character design"
        title={<>Small characters.<br />Big personalities.</>}
        text="A good character reads before it does anything. Each of these has a simple silhouette and one clear attitude: the pineapple holds its breath, the herb goes to work with a plunger and the red mascot is always planning something."
      >
        <div className="unreal-trio">
          <Media label="Pineapple / cheeks full of air" videoSrc={castPineapple} />
          <Media label="Herb / a hard worker" videoSrc={castHerb} />
          <Media label="Mascot / trouble on a cushion" videoSrc={castMascot} />
        </div>
        <div className="unreal-pair realism-second-row">
          <Media label="Skeleton / an open, elastic face" videoSrc={castSkeleton} />
          <Media label="Two pineapples / playing off each other" videoSrc={castDuo} />
        </div>
      </StorySection>

      <StorySection
        number="06"
        topic="Fur & feeling"
        title={<>Big eyes,<br />soft fur, real feeling.</>}
        text="The cats rely on small movements. A blink, a turned ear or a glance to the side is enough to suggest a thought. Warm backlight separates the fur from the background, and slow camera moves leave time to read the face."
      >
        <div className="unreal-trio">
          <Media label="Birthday / candlelight and a slow push in" videoSrc={catBirthday} />
          <Media label="Sofa / backlit fur" videoSrc={catSofa} />
          <Media label="Windowsill / into the close-up" videoSrc={catSill} />
        </div>
        <div className="unreal-pair realism-second-row">
          <Media label="Pink bow / eyes, ears and a change of mood" videoSrc={catBow} />
          <Media label="A hug / two characters in contact" videoSrc={catHug} />
        </div>
      </StorySection>

      <StorySection
        number="07"
        topic="LEGO & toy animation"
        title={<>Tiny sets,<br />lit like a film.</>}
        text="Plastic has its own rules: hard reflections, clean edges and faces that barely change. The feeling comes from the pose, the light and the camera. Clear bodies show the parts inside, studs run across the ground, and a brick city gives the figures somewhere to go."
      >
        <div className="unreal-trio">
          <Media label="Clear figure / every part inside" videoSrc={toyClear} />
          <Media label="Brick city / evening ride" videoSrc={toyBike} />
          <Media label="Bedtime / a moonlit set" videoSrc={toySleep} />
        </div>
        <div className="unreal-pair realism-second-row">
          <Media label="A hug / emotion through the pose" videoSrc={toyHug} />
          <Media label="A worried moment / one lamp, two figures" videoSrc={toyWorry} />
        </div>
      </StorySection>

      <StorySection
        number="08"
        topic="Realistic 3D visualization"
        title={<>Then the camera<br />travels inside.</>}
        text="Here the style turns realistic. The camera flies through a vessel, pushes in on clean studio renders and moves through a transparent body. Dark backgrounds and controlled highlights keep complex shapes easy to follow, while particles and fluid give a sense of depth and scale."
      >
        <div className="unreal-trio">
          <Media label="Fly-through / particles and depth" videoSrc={vizFlythrough} />
          <Media label="Kidneys / light follows the vessels" videoSrc={vizKidneys} />
          <Media label="Transparent body / from whole to detail" videoSrc={vizBody} />
        </div>
        <div className="unreal-pair realism-second-row">
          <Media label="Heart / studio lighting on black" videoSrc={vizHeart} />
          <Media label="Blue tunnel / color and flow" videoSrc={vizParticles} />
        </div>
      </StorySection>

      <section className="unreal-notes">
        <div>
          <div className="eyebrow">Production notes</div>
          <h2>Generated characters.<br />Directed as a film.</h2>
        </div>
        <div className="unreal-notes-copy">
          <p>
            Every character, set and 3D visualization shown here was generated with AI. The work brings together character design, visual storytelling, editing, motion graphics, narration and sound.
          </p>
          <p>Project film: Shayan Khan</p>
        </div>
      </section>

      <div className="detail-end">
        <a href="#/portfolio">← Back to all projects</a>
      </div>
      <Footer><span>AI film / 3D animation &amp; CGI</span></Footer>
    </main>
  );
}
