import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectCourse } from '../../features/courses/courseSlice';
import { saveNote, selectLessonNote } from '../../features/notes/notesSlice';

const NotesPage = () => {
  const { courseId, lessonIndex } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const course = useSelector((state) => state.courses.selectedCourse);
  const savedNote = useSelector(selectLessonNote(parseInt(courseId), parseInt(lessonIndex)));
  
  const [noteContent, setNoteContent] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState(null);

  useEffect(() => {
    dispatch(selectCourse(parseInt(courseId)));
  }, [courseId, dispatch]);

  useEffect(() => {
    if (savedNote) {
      setNoteContent(savedNote.content);
      setLastSaved(savedNote.lastUpdated);
    }
  }, [savedNote]);

  const handleSave = () => {
    setIsSaving(true);
    dispatch(saveNote({
      courseId: parseInt(courseId),
      lessonIndex: parseInt(lessonIndex),
      content: noteContent,
    }));
    setLastSaved(new Date().toISOString());
    
    setTimeout(() => {
      setIsSaving(false);
    }, 500);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleString();
  };

  if (!course) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center transition-colors duration-200">
        <div className="text-center">
          <div className="text-6xl mb-4">📚</div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Course not found</h2>
          <button
            onClick={() => navigate('/student/courses')}
            className="px-6 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
          >
            Back to Courses
          </button>
        </div>
      </div>
    );
  }

  const lesson = course.syllabus[parseInt(lessonIndex)];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4 transition-colors duration-200">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate(`/student/learning/${courseId}`)}
            className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition"
          >
            <span className="text-xl">←</span>
            <span className="font-medium">Back to Lesson</span>
          </button>
          
          <div className="flex items-center gap-4">
            {lastSaved && (
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Last saved: {formatDate(lastSaved)}
              </span>
            )}
            <button
              onClick={handleSave}
              disabled={isSaving}
              className={`px-6 py-2 rounded-lg font-semibold transition ${
                isSaving
                  ? 'bg-green-500 dark:bg-green-600 text-white'
                  : 'bg-blue-600 dark:bg-blue-500 text-white hover:bg-blue-700 dark:hover:bg-blue-600'
              }`}
            >
              {isSaving ? '✓ Saved!' : 'Save Notes'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 transition-colors duration-200">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Lesson {parseInt(lessonIndex) + 1}: {lesson}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">{course.title}</p>
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Your Notes
            </label>
            <textarea
              value={noteContent}
              onChange={(e) => setNoteContent(e.target.value)}
              placeholder="Take notes about this lesson... You can write down key concepts, questions, or anything you want to remember."
              className="w-full h-96 px-4 py-3 border-2 border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded-lg focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:focus:ring-blue-800 transition resize-none font-mono"
            />
          </div>

          <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700 transition-colors duration-200">
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {noteContent.length} characters
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setNoteContent('')}
                className="px-4 py-2 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition"
              >
                Clear
              </button>
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-blue-600 dark:bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition"
              >
                Save Notes
              </button>
            </div>
          </div>
        </div>

        <div className="mt-6 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-xl p-6 transition-colors duration-200">
          <div className="flex items-start gap-3">
            <div className="text-2xl">💡</div>
            <div>
              <h3 className="font-semibold text-blue-900 dark:text-blue-100 mb-1">Tips for Effective Note-Taking</h3>
              <ul className="text-sm text-blue-800 dark:text-blue-200 space-y-1">
                <li>• Write down key concepts and definitions</li>
                <li>• Note any questions you have for later review</li>
                <li>• Summarize important points in your own words</li>
                <li>• Your notes are automatically saved and synced</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesPage;
