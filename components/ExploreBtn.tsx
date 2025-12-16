'use client';

const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" onClick={() => console.log('Clicked')} className="mt-7 mx-auto">
        <a href="#events">
            Explore Events
        </a>
    </button>
  )
}

export default ExploreBtn