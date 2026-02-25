// Write your code here
import {AiFillCalendar} from 'react-icons/ai'

import './index.css'

const ProjectTimeLineCard = props => {
  const {data} = props
  const {projectTitle, description, duration, imageUrl, projectUrl} = data

  return (
    <div>
      <img className="image" src={imageUrl} alt="project" />
      <div className="title-duration-card">
        <h1 className="course-title">{projectTitle}</h1>
        <div>
          <AiFillCalendar />
          <p>{duration}</p>
        </div>
      </div>
      <p>{description}</p>
      <a href={projectUrl} target="_blank" rel="noreferrer">
        visit
      </a>
    </div>
  )
}
export default ProjectTimeLineCard
