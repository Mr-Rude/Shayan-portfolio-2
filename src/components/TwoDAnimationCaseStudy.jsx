import ViewportVideo from './ViewportVideo.jsx';
import Footer from './Footer.jsx';
import '../styles/cinematic-realism.css';
import { pickFilm } from '../lib/filmSource.js';
import film from '../assets/2D Animation/videos/2D Animation.mp4';
import filmLight from '../assets/mobile/2D Animation/videos/2D Animation.mp4';
import poster from '../assets/2D Animation/poster.optimized.webp';
import charConsultation from '../assets/2D Animation/videos/char-consultation.mp4';
import charOpinion from '../assets/2D Animation/videos/char-opinion.mp4';
import charPhone from '../assets/2D Animation/videos/char-phone.mp4';
import moodSideEye from '../assets/2D Animation/videos/mood-side-eye.mp4';
import moodFury from '../assets/2D Animation/videos/mood-fury.mp4';
import moodScroll from '../assets/2D Animation/videos/mood-scroll.mp4';
import moodSofa from '../assets/2D Animation/videos/mood-sofa.mp4';
import moodCar from '../assets/2D Animation/videos/mood-car.mp4';
import novelBroom from '../assets/2D Animation/videos/novel-broom.mp4';
import novelUnder from '../assets/2D Animation/videos/novel-under.mp4';
import novelScrub from '../assets/2D Animation/videos/novel-scrub.mp4';
import mechanicArrive from '../assets/2D Animation/videos/mechanic-arrive.mp4';
import mechanicCrew from '../assets/2D Animation/videos/mechanic-crew.mp4';
import mechanicDusk from '../assets/2D Animation/videos/mechanic-dusk.mp4';
import collageOffice from '../assets/2D Animation/videos/collage-office.mp4';
import collageNetwork from '../assets/2D Animation/videos/collage-network.mp4';
import collagePrint from '../assets/2D Animation/videos/collage-print.mp4';
import collageWeave from '../assets/2D Animation/videos/collage-weave.mp4';
import collageFlowers from '../assets/2D Animation/videos/collage-flowers.mp4';
import corkHeadlines from '../assets/2D Animation/videos/cork-headlines.mp4';
import corkPhotos from '../assets/2D Animation/videos/cork-photos.mp4';
import bookSkyline from '../assets/2D Animation/book-skyline.optimized.webp';
import bookDoctor from '../assets/2D Animation/book-doctor.optimized.webp';
import bookWard from '../assets/2D Animation/book-ward.optimized.webp';
import bookGarden from '../assets/2D Animation/book-garden.optimized.webp';
import bookShop from '../assets/2D Animation/book-shop.optimized.webp';
import bookFarm from '../assets/2D Animation/book-farm.optimized.webp';

// Same layout as the Cinematic Realism page: shared unreal-* classes plus the realism-case-study additions for 9:16 footage.
function Media({ label, image, videoSrc }) {
  return (
    <figure className={`unreal-media${videoSrc ? ' unreal-media--portrait' : ''}`} aria-label={label}>
      <div className={`unreal-media-frame ${videoSrc ? 'unreal-media-frame--video' : 'unreal-media-frame--image'}`}>
        {image && <img src={image} alt={label} width="800" height="1421" loading="lazy" decoding="async" />}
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

export default function TwoDAnimationCaseStudy() {
  return (
    <main className="wrap detail open unreal-case-study realism-case-study" id="project">
      <a className="back" href="#/portfolio">← All projects</a>

      <div className="unreal-intro">
        <div>
          <div className="eyebrow">Selected project / AI film</div>
          <h1>2D animation<br />&amp; illustration</h1>
        </div>
        <div className="unreal-intro-copy">
          <p className="unreal-summary">
            Five illustrated worlds, from a bad-tempered mosquito to a painted city at dusk, in a one-minute film made with AI.
          </p>
          <p>
            Each chapter has its own drawing style: character animation, graphic novel, paper collage, corkboard and storybook.
          </p>
          <dl className="unreal-meta">
            <div><dt>Project type</dt><dd>AI-generated film</dd></div>
            <div><dt>Tools</dt><dd>GPT + Claude + Higgsfield + ElevenLabs</dd></div>
            <div><dt>Format</dt><dd>0:57 film<br />1920 × 1080</dd></div>
          </dl>
        </div>
      </div>

      <section className="unreal-hero">
        <div className="unreal-labels">
          <span>01 / Final film</span>
          <span>Final cut · 0:57</span>
        </div>
        <figure className="unreal-media unreal-media--wide" aria-label="Final film">
          <div className="unreal-media-frame unreal-media-frame--video">
            <ViewportVideo muted src={pickFilm(film, filmLight)} poster={poster} title="2D animation and illustration / final film" autoPlay controls loop playsInline />
          </div>
        </figure>
        <div className="unreal-caption">
          <h2>Five styles. One film.</h2>
          <p>
            The film opens close on the mosquito’s face, pulls back to reveal the other worlds, then gives each style its own chapter.
          </p>
        </div>
      </section>

      <StorySection
        number="02"
        topic="Character animation"
        title={<>A doctor, a patient<br />and one loud mosquito.</>}
        text="Simple shapes leave the acting to the eyes, the mouth and the timing. The patient keeps her dark bob and grey dress from the hospital corridor to the doctor’s office, and the mosquito is never far behind her."
      >
        <div className="unreal-trio">
          <Media label="Corridor / an unwanted companion" videoSrc={charPhone} />
          <Media label="Doctor’s office / three characters in one scene" videoSrc={charConsultation} />
          <Media label="Close-up / a second opinion" videoSrc={charOpinion} />
        </div>
      </StorySection>

      <StorySection
        number="03"
        topic="Expression & timing"
        title={<>Small faces.<br />Big moods.</>}
        text="A lowered eyelid, a raised arm or a slow blink is enough to change the joke. The mosquito moves from suspicion to fury, while the quieter scenes hold a pose and let the expression do the work."
      >
        <div className="unreal-trio">
          <Media label="Suspicion / eyes and brows" videoSrc={moodSideEye} />
          <Media label="Fury / open gestures" videoSrc={moodFury} />
          <Media label="Impatience / reading over a shoulder" videoSrc={moodScroll} />
        </div>
        <div className="unreal-pair realism-second-row">
          <Media label="A low moment / stillness" videoSrc={moodSofa} />
          <Media label="Relief / a slow blink" videoSrc={moodCar} />
        </div>
      </StorySection>

      <StorySection
        number="04"
        topic="Graphic novel"
        title={<>Ink, rust<br />and engine grease.</>}
        text="Heavy ink lines and flat shadows give the garage the look of a printed comic. The framing moves from a full figure to a low angle under the truck, then close enough to see the dirt on his hands."
      >
        <div className="unreal-trio">
          <Media label="Full figure / clean ink lines" videoSrc={novelBroom} />
          <Media label="Under the truck / low angle" videoSrc={novelUnder} />
          <Media label="Close-up / texture and grime" videoSrc={novelScrub} />
        </div>
      </StorySection>

      <StorySection
        number="05"
        topic="Character consistency"
        title={<>Same mechanic.<br />Different hour.</>}
        text="Bright daylight at the garage door, soft window light in the workshop, then a lantern at sunset. His face, blue shirt and brown trousers carry through, so the shots read as parts of one story."
      >
        <div className="unreal-trio">
          <Media label="Garage door / daylight" videoSrc={mechanicArrive} />
          <Media label="Workshop / window light" videoSrc={mechanicCrew} />
          <Media label="Roadside / lantern and sunset" videoSrc={mechanicDusk} />
        </div>
      </StorySection>

      <StorySection
        number="06"
        topic="Paper collage"
        title={<>Torn edges,<br />old print, new motion.</>}
        text="Newspaper, botanical prints and cut-out figures are layered like a scrapbook page. The camera moves through the layers, and torn strips peel back to open the next picture."
      >
        <div className="unreal-trio">
          <Media label="Cut-out figures / torn newspaper" videoSrc={collageOffice} />
          <Media label="Vintage print / moving into the page" videoSrc={collageNetwork} />
          <Media label="Layered scenes / one crowded page" videoSrc={collagePrint} />
        </div>
        <div className="unreal-pair realism-second-row">
          <Media label="Woven texture / a paper transition" videoSrc={collageWeave} />
          <Media label="Paper flowers / cut-out botanicals" videoSrc={collageFlowers} />
        </div>
      </StorySection>

      <StorySection
        number="07"
        topic="Corkboard & storyboard"
        title={<>One pin<br />at a time.</>}
        text="The board starts almost empty and fills up piece by piece. Each note or photograph lands in reading order, so the layout tells the viewer where to look next."
      >
        <div className="unreal-pair">
          <Media label="Headlines / paper notes set the scene" videoSrc={corkHeadlines} />
          <Media label="Photographs / the story builds" videoSrc={corkPhotos} />
        </div>
      </StorySection>

      <StorySection
        number="08"
        topic="Storybook illustration"
        title={<>From an old skyline<br />to a sunlit farm.</>}
        text="Warm light, pencil texture and rounded faces hold the storybook together across two eras. The first three paintings follow a doctor from the city to the ward. The next three stay with one man in a green cardigan as the setting changes around him."
      >
        <div className="unreal-trio">
          <Media label="The city / dusk over the river" image={bookSkyline} />
          <Media label="The doctor / arriving at the ward" image={bookDoctor} />
          <Media label="The ward / the same room, wider" image={bookWard} />
        </div>
        <div className="unreal-trio realism-second-row">
          <Media label="Garden / green cardigan" image={bookGarden} />
          <Media label="Shopfront / the same walk" image={bookShop} />
          <Media label="Farm / the same character" image={bookFarm} />
        </div>
      </StorySection>

      <section className="unreal-notes">
        <div>
          <div className="eyebrow">Production notes</div>
          <h2>Generated drawings.<br />Directed as a film.</h2>
        </div>
        <div className="unreal-notes-copy">
          <p>
            Every character and illustrated scene shown here was generated with AI. The work brings together visual storytelling, character consistency, editing, motion graphics, narration and sound.
          </p>
          <p>Project film: Shayan Khan</p>
        </div>
      </section>

      <div className="detail-end">
        <a href="#/portfolio">← Back to all projects</a>
      </div>
      <Footer><span>AI film / 2D animation &amp; illustration</span></Footer>
    </main>
  );
}
