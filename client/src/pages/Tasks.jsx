import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchTasks, createTask, updateTask } from '../store/slices/taskSlice';
import { fetchProjects } from '../store/slices/projectSlice';
import { fetchUsers } from '../store/slices/userSlice';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { toast } from 'react-hot-toast';
import TaskModal from '../components/TaskModal';

const Tasks = () => {
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const dispatch = useDispatch();
  const { tasks, loading } = useSelector(state => state.tasks);
  const { projects } = useSelector(state => state.projects);
  const { users } = useSelector(state => state.users);

  useEffect(() => {
    dispatch(fetchTasks());
    dispatch(fetchProjects());
    dispatch(fetchUsers());
  }, [dispatch]);

  const handleDragEnd = (result) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;
    const newStatus = destination.droppableId;

    dispatch(updateTask({
      id: draggableId,
      taskData: { status: newStatus }
    })).then(() => {
      toast.success('Task status updated');
    });
  };

  const handleCreateTask = (taskData) => {
    dispatch(createTask(taskData)).then(() => {
      toast.success('Task created successfully');
      setShowModal(false);
    });
  };

  const handleUpdateTask = (taskData) => {
    dispatch(updateTask({ id: editingTask._id, taskData })).then(() => {
      toast.success('Task updated successfully');
      setShowModal(false);
      setEditingTask(null);
    });
  };

  const openEditModal = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  const getTasksByStatus = (status) => {
    return tasks.filter(task => task.status === status);
  };

  const columns = [
    { id: 'Todo', title: 'To Do', color: 'bg-slate-50/50 border-slate-200 hover:border-blue-300 hover:shadow-[0_20px_50px_rgb(59,130,246,0.1)]', headerColor: 'text-blue-600' },
    { id: 'In Progress', title: 'In Progress', color: 'bg-slate-50/50 border-slate-200 hover:border-indigo-300 hover:shadow-[0_20px_50px_rgb(99,102,241,0.1)]', headerColor: 'text-indigo-600' },
    { id: 'Done', title: 'Done', color: 'bg-slate-50/50 border-slate-200 hover:border-emerald-300 hover:shadow-[0_20px_50px_rgb(16,185,129,0.1)]', headerColor: 'text-emerald-600' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center animate-fade-in-up pb-4 border-b border-slate-200/50">
        <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-blue-600 tracking-tight">Tasks</h1>
        <button
          onClick={() => setShowModal(true)}
          className="animate-sweep relative flex items-center justify-center px-6 py-3 font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-md hover:shadow-[0_10px_30px_rgb(59,130,246,0.25)] transform hover:-translate-y-1 transition-all duration-300 overflow-hidden"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
          Create Task
        </button>
      </div>

      {loading ? (
        <div className="text-center py-8">Loading...</div>
      ) : (
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {columns.map((column, index) => (
              <div key={column.id} className={`group ${column.color} p-6 rounded-3xl border transition-all duration-500 ease-out flex flex-col animate-fade-in-up hover:-translate-y-1`} style={{ animationDelay: `${index * 0.1}s` }}>
                <h3 className={`text-xl font-extrabold mb-6 flex items-center transition-colors duration-300 ${column.headerColor}`}>
                  <span className="w-2 h-6 rounded-full bg-current mr-3 opacity-70 group-hover:opacity-100 group-hover:scale-y-125 transition-all"></span>
                  {column.title}
                </h3>
                <Droppable droppableId={column.id}>
                  {(provided) => (
                    <div
                      ref={provided.innerRef}
                      {...provided.droppableProps}
                      className="space-y-3 min-h-[400px]"
                    >
                      {getTasksByStatus(column.id).map((task, index) => (
                        <Draggable key={task._id} draggableId={task._id} index={index}>
                          {(provided) => (
                            <div
                              ref={provided.innerRef}
                              {...provided.draggableProps}
                              {...provided.dragHandleProps}
                              className="bg-white/90 backdrop-blur-sm p-5 rounded-2xl shadow-[0_4px_15px_rgb(0,0,0,0.02)] border border-slate-100 cursor-pointer hover:shadow-[0_15px_30px_rgb(0,0,0,0.08)] transform hover:-translate-y-1 transition-all duration-300"
                              onClick={() => openEditModal(task)}
                            >
                              <h4 className="font-bold text-slate-800 mb-2 truncate group-hover:text-blue-600">{task.title}</h4>
                              <p className="text-sm text-slate-500 mb-4 line-clamp-2 leading-relaxed">{task.description}</p>
                              <div className="flex justify-between items-center text-xs font-semibold">
                                <span className={`px-2.5 py-1 rounded-md border ${
                                  task.priority === 'High' || task.priority === 'Urgent' ? 'bg-rose-50 text-rose-600 border-rose-100' :
                                  task.priority === 'Medium' ? 'bg-amber-50 text-amber-600 border-amber-100' :
                                  'bg-emerald-50 text-emerald-600 border-emerald-100'
                                }`}>
                                  {task.priority === 'Urgent' && '🔴 '}
                                  {task.priority === 'High' && '🟠 '}
                                  {task.priority === 'Medium' && '🟡 '}
                                  {task.priority === 'Low' && '⚪️ '}
                                  {task.priority}
                                </span>
                                {task.assignedTo && (
                                  <span className="text-slate-400 flex items-center bg-slate-50 px-2 py-1 rounded-md border border-slate-100">
                                    <svg className="w-3.5 h-3.5 mr-1 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                    {task.assignedTo.name}
                                  </span>
                                )}
                              </div>
                            </div>
                          )}
                        </Draggable>
                      ))}
                      {provided.placeholder}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      )}

      {showModal && (
        <TaskModal
          task={editingTask}
          projects={projects}
          users={users}
          onClose={() => {
            setShowModal(false);
            setEditingTask(null);
          }}
          onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
        />
      )}
    </div>
  );
};

export default Tasks;