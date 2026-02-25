// Write your code here
import {AiFillClockCircle} from 'react-icons/ai'
import './index.css'

const CourseTimelineCard = props => {
  const {data} = props
  const {courseTitle, duration, description, tagsList} = data

  return (
    <div>
      <div className="title-duration-card">
        <h1 className="course-title">{courseTitle}</h1>
        <div className="title-duration-card">
          <AiFillClockCircle />
          <p>{duration}</p>
        </div>
      </div>
      <p>{description}</p>
      <div className="tags">
        {tagsList.map(items => (
          <p className="lists" key={items.name}>
            {items.name}
          </p>
        ))}
      </div>
    </div>
  )
}
export default CourseTimelineCard
