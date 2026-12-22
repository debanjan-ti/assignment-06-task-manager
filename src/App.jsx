import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext.jsx';
import AppLayout from './components/AppLayout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import TasksLayout from './pages/TasksLayout.jsx';
import TasksPage from './pages/TasksPage.jsx';
import AddTaskPage from './pages/AddTaskPage.jsx';
import TaskDetailsPage from './pages/TaskDetailsPage.jsx';
import CompletedTasksPage from './pages/CompletedTasksPage.jsx';
import AccessGatePage from './pages/AccessGatePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  return (
    <TaskProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout />}>
            <Route index element={<DashboardPage />} />

            <Route path="tasks" element={<TasksLayout />}>
              <Route index element={<TasksPage />} />
              <Route
                path="add"
                element={
                  <ProtectedRoute>
                    <AddTaskPage />
                  </ProtectedRoute>
                }
              />
              <Route path="completed" element={<CompletedTasksPage />} />
              <Route path=":id" element={<TaskDetailsPage />} />
            </Route>

            <Route
              path="completed"
              element={<Navigate to="/tasks/completed" replace />}
            />
            <Route path="access" element={<AccessGatePage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TaskProvider>
  );
}

export default App;
