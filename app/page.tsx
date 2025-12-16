import EventsCard from '@/components/EventsCard'
import ExploreBtn from '@/components/ExploreBtn'
import React from 'react'

const events = [
  {image:'/images/event1.png', title: 'Event 1'},
  {image:'/images/event2.png', title: 'Event 2'},
]
const Page = () => {
  return (
    <section>
      <h1>The Hub for every dev, starts here</h1>
      <p>John Ibraham is an actor, he play here plus vilian roles in movies.</p>
      <ExploreBtn />

      <div className='mt-7 space-y-7'>
        <h3>Featured Events</h3>
        <ul className='events'>
            {events.map((event) => (
              <li key={event.title}> 
                <EventsCard {...event} />
              </li>
            ))}
        </ul>
      </div>
    </section>
  )
}

export default Page