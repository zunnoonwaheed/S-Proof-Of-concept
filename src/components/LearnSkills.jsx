import './LearnSkills.css'
import learnSkillsImg from '../pics/learn-skills.png'

const LearnSkills = () => {
  return (
    <section className="learn-skills">
      <div className="learn-skills-image">
        <img src={learnSkillsImg} alt="Workshop posters and learning materials" />
      </div>

      <div className="learn-skills-content">
        <h2>Learn the skills your portfolio is missing</h2>
        <p>
          Join workshops and sessions with top creatives to improve your craft, deepen your style and create new work you can add to it.
        </p>
        <button className="cta-button">Start learning</button>
      </div>
    </section>
  )
}

export default LearnSkills
