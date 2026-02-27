import { addNotification } from '../../features/notifications/notificationSlice';

const notificationMiddleware = store => next => action => {
  const result = next(action);
  const state = store.getState();
  
  // 1. Instructor creates a course -> Notify Admin and Students
  if (action.type === 'courses/createCourse') {
    // Notify Admin about pending approval
    store.dispatch(addNotification({
      recipientRole: 'admin',
      message: `New course submitted for approval: ${action.payload.title}`,
      type: 'info',
      relatedId: action.payload.id,
      timestamp: new Date().toISOString()
    }));
  }

  // 2. Admin updates course status -> Notify Instructor and Students
  if (action.type === 'courses/updateCourse') {
    const updatedCourse = action.payload;
    if (updatedCourse.status === 'approved') {
        const course = state.courses.courseList.find(c => c.id === updatedCourse.id);
        if (course) {
            // Notify Instructor
            store.dispatch(addNotification({
                recipientRole: 'instructor',
                recipientId: course.instructorId,
                message: `Your course "${course.title}" has been approved.`,
                type: 'success',
                relatedId: course.id,
                timestamp: new Date().toISOString()
            }));

            // Notify Students (Broadcast)
            store.dispatch(addNotification({
                recipientRole: 'student',
                message: `New course available: ${course.title}`,
                type: 'info',
                relatedId: course.id,
                timestamp: new Date().toISOString()
            }));
        }
    }
  }

  // 3. Student enrolls -> Notify Instructor
  if (action.type === 'enrollments/enrollStudent') {
      const { courseId, studentName } = action.payload;
      const course = state.courses.courseList.find(c => c.id === courseId);
      
      if (course) {
        store.dispatch(addNotification({
            recipientRole: 'instructor',
            recipientId: course.instructorId,
            message: `${studentName} enrolled in "${course.title}"`,
            type: 'info',
            relatedId: courseId,
            timestamp: new Date().toISOString()
        }));
      }
  }
  
  return result;
};

export default notificationMiddleware;
