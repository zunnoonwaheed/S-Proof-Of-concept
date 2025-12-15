import './Collaborate.css'
import collaborateImg from '../pics/collaborate.png'

const Collaborate = () => {
  return (
    <section className="collaborate">
      <div className="collaborate-image">
        <img src={collaborateImg} alt="Creative profile card" />
      </div>

      <div className="collaborate-content">
        <h2>Collaborate with others to fill the gaps.</h2>
        <p>
          Whether you're early in your journey or just refining your voice, meet creatives who can help you make new projects that strengthen your portfolio.
        </p>
        <button className="cta-button">Start collaborating</button>
      </div>
    </section>
  )
}

export default Collaborate
