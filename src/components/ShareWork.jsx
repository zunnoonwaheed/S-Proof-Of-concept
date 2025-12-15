import './ShareWork.css'
import shareWorkImg from '../pics/share-work.png'

const ShareWork = () => {
  return (
    <section className="share-work">
      <div className="share-work-image">
        <img src={shareWorkImg} alt="Creative photography portfolio" />
      </div>

      <div className="share-work-content">
        <h2>Share your work and get matched to opportunities</h2>
        <p>
          Once your portfolio is visible, sondr connects you to collaborators and clients searching for your specific style.
          You can also join talent pools, to be considered for work by the exact people you want to work with.
        </p>
        <button className="cta-button">Share your work</button>
      </div>
    </section>
  )
}

export default ShareWork
