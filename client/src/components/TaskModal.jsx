import { useState } from 'react';

const TaskModal = ({ task, projects = [], users = [], onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    priority: task?.priority || 'Medium',
    deadline: task?.deadline ? new Date(task.deadline).toISOString().slice(0, 10) : '',
    status: task?.status || 'Todo',
    assignedTo: task?.assignedTo?._id || '',
    projectId: task?.projectId?._id || (projects[0]?._id || ''),
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({
      ...formData,
      deadline: formData.deadline || null,
      assignedTo: formData.assignedTo || undefined,
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 backdrop-blur-md animate-overlay-fade px-4">
      <div className="relative w-full max-w-2xl bg-white/95 backdrop-blur-3xl rounded-3xl shadow-[0_20px_60px_rgb(0,0,0,0.15)] overflow-hidden border border-white animate-pop-in">
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-gradient-to-r from-slate-50 to-white">
          <h2 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            {task ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button onClick={onClose} className="p-2 rounded-full text-slate-400 hover:text-rose-500 hover:bg-rose-50 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <form className="p-8 space-y-6" onSubmit={handleSubmit}>
          <div className="group">
            <label className="block text-sm font-bold text-slate-700 mb-2">Task Title</label>
            <input
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
              className="block w-full rounded-xl px-4 py-3 border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300"
              placeholder="e.g. Implement authentication"
            />
          </div>
          <div className="group">
            <label className="block text-sm font-bold text-slate-700 mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="block w-full rounded-xl px-4 py-3 border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 resize-none"
              placeholder="Provide context and details..."
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Deadline</label>
              <input
                name="deadline"
                type="date"
                value={formData.deadline}
                onChange={handleChange}
                className="block w-full rounded-xl px-4 py-3 border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Priority</label>
              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                className="block w-full rounded-xl px-4 py-3 border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300"
              >
                <option value="Low">⚪️ Low</option>
                <option value="Medium">🟡 Medium</option>
                <option value="High">🟠 High</option>
                <option value="Urgent">🔴 Urgent</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Status</label>
              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="block w-full rounded-xl px-4 py-3 border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300"
              >
                <option value="Todo">📌 Todo</option>
                <option value="In Progress">🚀 In Progress</option>
                <option value="Done">✅ Done</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Project</label>
              <select
                name="projectId"
                value={formData.projectId}
                onChange={handleChange}
                className="block w-full rounded-xl px-4 py-3 border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300"
              >
                {projects.map((project) => (
                  <option key={project._id} value={project._id}>{project.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Assignee</label>
              <select
                name="assignedTo"
                value={formData.assignedTo}
                onChange={handleChange}
                className="block w-full rounded-xl px-4 py-3 border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300"
              >
                <option value="">Unassigned</option>
                {users.map((user) => (
                  <option key={user._id} value={user._id}>{user.name} — {user.role}</option>
                ))}
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-4 mt-8 pt-4 border-t border-slate-100">
            <button type="button" onClick={onClose} className="px-6 py-3 font-semibold text-slate-500 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 hover:text-slate-700 transition-all">
              Cancel
            </button>
            <button type="submit" className="animate-sweep group relative overflow-hidden px-8 py-3 font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-300">
              {task ? 'Save Changes' : 'Publish Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TaskModal;