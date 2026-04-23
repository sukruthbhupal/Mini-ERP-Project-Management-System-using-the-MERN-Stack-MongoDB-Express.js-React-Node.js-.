import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjects, createProject, updateProject, deleteProject } from '../store/slices/projectSlice';
import { fetchUsers } from '../store/slices/userSlice';
import { toast } from 'react-hot-toast';
import ProjectModal from '../components/ProjectModal';

const Projects = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingProject, setEditingProject] = useState(null);
  const dispatch = useDispatch();
  const { projects, loading } = useSelector(state => state.projects);
  const { user } = useSelector(state => state.auth);
  const { users } = useSelector(state => state.users);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleCreateProject = (projectData) => {
    dispatch(createProject(projectData)).then(() => {
      toast.success('Project created successfully');
      setShowModal(false);
    });
  };

  const handleUpdateProject = (projectData) => {
    dispatch(updateProject({ id: editingProject._id, projectData })).then(() => {
      toast.success('Project updated successfully');
      setShowModal(false);
      setEditingProject(null);
    });
  };

  const handleDeleteProject = (id) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      dispatch(deleteProject(id)).then(() => {
        toast.success('Project deleted successfully');
      });
    }
  };

  const openEditModal = (project) => {
    setEditingProject(project);
    setShowModal(true);
  };

  const canEditProject = (project) => {
    return user.role === 'Admin' || project.createdBy._id === user.id;
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center animate-fade-in-up pb-4 border-b border-slate-200/50">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-blue-600 tracking-tight">Projects</h1>
        <button
          onClick={() => setShowModal(true)}
          className="animate-sweep relative flex items-center justify-center px-6 py-3 font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-md hover:shadow-[0_10px_30px_rgb(59,130,246,0.25)] transform hover:-translate-y-1 transition-all duration-300 overflow-hidden"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          Create Project
        </button>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={project._id} className="group relative bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_20px_50px_rgb(59,130,246,0.12)] transition-all duration-500 ease-out hover:-translate-y-2 animate-fade-in-up" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl pointer-events-none"></div>
              <h3 className="text-xl font-extrabold text-slate-800 mb-3 group-hover:text-blue-600 transition-colors duration-300">{project.name}</h3>
              <p className="text-slate-500 mb-6 line-clamp-2 leading-relaxed">{project.description}</p>
              <div className="flex justify-between items-center mb-6">
                <span className={`px-3 py-1.5 rounded-lg text-xs font-bold ${
                  project.status === 'Completed' ? 'bg-emerald-100 text-emerald-700 border border-emerald-200' :
                  project.status === 'In Progress' ? 'bg-blue-100 text-blue-700 border border-blue-200' :
                  'bg-slate-100 text-slate-700 border border-slate-200'
                }`}>
                  {project.status === 'Planning' && '📌 '}
                  {project.status === 'In Progress' && '🚀 '}
                  {project.status === 'Completed' && '✅ '}
                  {project.status === 'On Hold' && '⏸ '}
                  {project.status}
                </span>
                {project.deadline && (
                  <span className="text-xs font-semibold text-slate-400 flex items-center bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                    <svg className="w-3.5 h-3.5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    {new Date(project.deadline).toLocaleDateString()}
                  </span>
                )}
              </div>
              <div className="flex justify-between items-center pt-4 border-t border-slate-100">
                <div className="text-xs font-bold text-slate-400 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
                  {project.members.length} Members
                </div>
                {canEditProject(project) && (
                  <div className="space-x-3">
                    <button
                      onClick={() => openEditModal(project)}
                      className="text-sm font-semibold text-blue-500 hover:text-blue-700 transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteProject(project._id)}
                      className="text-sm font-semibold text-rose-500 hover:text-rose-700 transition-colors"
                    >
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <ProjectModal
          project={editingProject}
          users={users}
          onClose={() => {
            setShowModal(false);
            setEditingProject(null);
          }}
          onSubmit={editingProject ? handleUpdateProject : handleCreateProject}
        />
      )}
    </div>
  );
};

export default Projects;