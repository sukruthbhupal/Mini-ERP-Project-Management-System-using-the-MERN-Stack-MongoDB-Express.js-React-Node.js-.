import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProjects } from '../store/slices/projectSlice';
import { fetchTasks } from '../store/slices/taskSlice';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { projects } = useSelector(state => state.projects);
  const { tasks } = useSelector(state => state.tasks);

  useEffect(() => {
    dispatch(fetchProjects());
    dispatch(fetchTasks());
  }, [dispatch]);

  const totalProjects = projects.length;
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.status === 'Done').length;
  const pendingTasks = totalTasks - completedTasks;

  const taskStatusData = [
    { name: 'Completed', value: completedTasks, color: '#10B981' },
    { name: 'Pending', value: pendingTasks, color: '#F59E0B' },
  ];

  const projectStatusData = projects.reduce((acc, project) => {
    const status = project.status;
    acc[status] = (acc[status] || 0) + 1;
    return acc;
  }, {});

  const projectChartData = Object.entries(projectStatusData).map(([status, count]) => ({
    status,
    count,
  }));

  return (
    <div className="space-y-10 animate-fade-in-up">
      <div className="flex items-center justify-between pb-6 border-b border-slate-200/60">
        <h1 className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-slate-800 via-blue-600 to-slate-800 bg-[length:200%_auto] animate-text-shimmer tracking-tight drop-shadow-sm">
          Dashboard Overview
        </h1>
        <div className="hidden md:flex space-x-3">
          <span className="animate-float px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-sm font-bold shadow-sm border border-indigo-100">Live Metrics</span>
          <span className="animate-float px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-sm font-bold shadow-sm border border-emerald-100" style={{ animationDelay: '1s' }}>System Online</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Projects Card */}
        <div className="group relative bg-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white hover:shadow-[0_20px_50px_rgb(59,130,246,0.15)] hover:-translate-y-2 transition-all duration-500 ease-out overflow-hidden cursor-pointer">
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl transform group-hover:scale-150"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          <div className="relative flex items-center">
            <div className="p-5 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg ring-4 ring-blue-50 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="ml-6 transform group-hover:translate-x-2 transition-transform duration-500">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Projects</p>
              <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-slate-800 to-blue-600 mt-1">{totalProjects}</p>
            </div>
          </div>
        </div>

        {/* Completed Tasks Card */}
        <div className="group relative bg-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white hover:shadow-[0_20px_50px_rgb(16,185,129,0.15)] hover:-translate-y-2 transition-all duration-500 ease-out overflow-hidden cursor-pointer" style={{ animationDelay: '0.1s' }}>
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl transform group-hover:scale-150"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-emerald-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          <div className="relative flex items-center">
            <div className="p-5 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl shadow-lg ring-4 ring-emerald-50 group-hover:scale-110 group-hover:-rotate-6 transition-all duration-500">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-6 transform group-hover:translate-x-2 transition-transform duration-500">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Completed Tasks</p>
              <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-slate-800 to-emerald-500 mt-1">{completedTasks}</p>
            </div>
          </div>
        </div>

        {/* Pending Tasks Card */}
        <div className="group relative bg-white/90 backdrop-blur-3xl p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white hover:shadow-[0_20px_50px_rgb(245,158,11,0.15)] hover:-translate-y-2 transition-all duration-500 ease-out overflow-hidden cursor-pointer" style={{ animationDelay: '0.2s' }}>
          <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl transform group-hover:scale-150"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-amber-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
          <div className="relative flex items-center">
            <div className="p-5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl shadow-lg ring-4 ring-orange-50 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div className="ml-6 transform group-hover:translate-x-2 transition-transform duration-500">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pending Tasks</p>
              <p className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-slate-800 to-orange-500 mt-1">{pendingTasks}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-500 ease-out">
          <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center group-hover:text-blue-600 transition-colors duration-300">
            <span className="w-2 h-7 bg-gradient-to-b from-blue-400 to-indigo-600 rounded-full mr-4 shadow-sm group-hover:scale-y-125 transition-transform duration-300"></span>
            Task Status Analytics
          </h3>
          <ResponsiveContainer width="100%" height={320}>
            <PieChart>
              <Pie
                data={taskStatusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                innerRadius={60}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                paddingAngle={5}
                stroke="none"
              >
                {taskStatusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="group bg-white/80 backdrop-blur-sm p-8 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 hover:shadow-[0_20px_50px_rgb(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-500 ease-out">
          <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center group-hover:text-indigo-600 transition-colors duration-300">
            <span className="w-2 h-7 bg-gradient-to-b from-indigo-400 to-purple-600 rounded-full mr-4 shadow-sm group-hover:scale-y-125 transition-transform duration-300"></span>
            Project Progress
          </h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={projectChartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
              <XAxis dataKey="status" axisLine={false} tickLine={false} tick={{fill: '#64748B', fontWeight: 600}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748B', fontWeight: 600}} dx={-10} />
              <Tooltip cursor={{fill: '#F1F5F9', opacity: 0.5}} contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} />
              <Bar dataKey="count" fill="url(#colorUv)" radius={[6, 6, 0, 0]}>
                {
                  projectChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={'#6366F1'} />
                  ))
                }
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;