// Write your code here
import {Chrono} from 'react-chrono'
import './index.css'
import CourseTimeLineCard from '../CourseTimelineCard'
import ProjectTimeLineCard from '../ProjectTimelineCard'

const TimelineView = props => {
  const {timelineItemsList} = props
  const timeLine = timelineItemsList.filter(item => item.title !== undefined)
  console.log(timeLine)

  return (
    <div className="timelineview-container">
      <h1 className="journey">MY JOURNEY OF CCBP 4.0</h1>

      <div>
        <Chrono mode="VERTICAL_ALTERNATING" items={timeLine}>
          {timelineItemsList.map(items =>
            items.categoryId === 'COURSE' ? (
              <CourseTimeLineCard key={items.categoryId} data={items} />
            ) : (
              <ProjectTimeLineCard key={items.categoryId} data={items} />
            ),
          )}
        </Chrono>
      </div>
    </div>
  )
}
export default TimelineView
