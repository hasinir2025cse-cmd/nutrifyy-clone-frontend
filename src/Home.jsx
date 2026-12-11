import DitherVeil from './components/DitherVeil'
import FeatureCard from './components/FeatureCard'
import StatsCard from './components/StatsCard'
import Accordion from './components/Accordion'
import TestimonialCard from './components/TestimonialCard'
import NewsletterForm from './components/NewsletterForm'

function Home() {
  const faqs = [
    { question: 'What is this project about?', answer: 'This is a React practice project with different pages and reusable UI components.' },
    { question: 'What does a reusable component mean?', answer: 'A reusable component is a small UI part that can be used in different places by passing props.' },
    { question: 'Can components have their own state?', answer: 'Yes. For example, this accordion and the newsletter form use the useState hook to manage interaction.' }
  ]

  return (
    <>
      <main className="home-page">
        <DitherVeil />
        <div className="home-overlay" />
        <section className="home-content">
          <p className="home-kicker">WELCOME TO MY PROJECT</p>
          <h1>Explore Something<br />Creative.</h1>
          <p>Discover products, recipes, photos and people in one place.</p>
          <span className="home-scroll-note">INTERACTIVE DITHER VEIL · MOVE YOUR CURSOR</span>
        </section>
      </main>

      <section className="home-components">
        <div className="home-section-heading">
          <p className="home-kicker">BUILT WITH REACT</p>
          <h2>Explore the Components</h2>
          <p>Reusable components created to keep the interface clean and consistent.</p>
        </div>

        <div className="home-feature-grid">
          <FeatureCard icon="▦" title="Photo Gallery" description="Browse a collection of photos displayed in an animated grid layout." tag="PHOTOS" />
          <FeatureCard icon="◈" title="User Profiles" description="View user information in reusable profile cards with a holographic style." tag="USERS" />
        </div>

        <div className="home-stats-grid">
          <StatsCard value="07" label="Main Pages" description="Home, Products, Recipes, Register, Login, Photos and Users." />
          <StatsCard value="09" label="Reusable Components" description="Dither Veil, Drift Wall, Grid Motion, Holo Card, Feature Card, Stats Card, Accordion, Testimonial Card and Newsletter Form." />
          <StatsCard value="React" label="Frontend" description="Built using React components, props, state and CSS." />
        </div>
      </section>

      <section className="home-components home-extra-section">
        <div className="home-section-heading">
          <p className="home-kicker">INTERACTIVE COMPONENT</p>
          <h2>Frequently Asked Questions</h2>
          <p>Click each question to open or close its answer.</p>
        </div>
        <Accordion items={faqs} />
      </section>

      <section className="home-components home-extra-section">
        <div className="home-section-heading">
          <p className="home-kicker">PROPS PRACTICE</p>
          <h2>What People Say</h2>
          <p>Same component reused with different props.</p>
        </div>
        <div className="home-feature-grid">
          <TestimonialCard quote="The layout is simple and easy to explore." name="Aarav" role="Student" initials="A" />
          <TestimonialCard quote="I like seeing different React components on one page." name="Meera" role="Learner" initials="M" />
        </div>
      </section>

      <section className="home-components home-extra-section">
        <div className="home-section-heading">
          <p className="home-kicker">FORM COMPONENT</p>
          <h2>Join the Updates</h2>
          <p>Try entering an email address and submitting the form.</p>
        </div>
        <NewsletterForm />
      </section>
    </>
  )
}

export default Home
