import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, BookOpen, GraduationCap, 
  CreditCard, Bell, Search, User, LogOut, Calendar 
} from 'lucide-react';


const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const user = { name: "Jordan Smith", role: "Undergraduate", id: "2025-0982" };

  useEffect(() => {
    // Simulating an API fetch for student data
    setTimeout(() => setLoading(false), 800);
  }, []);

  if (loading) return (
    <div className="h-screen w-full flex items-center justify-center bg-gray-50">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
    </div>
  );

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* --- Sidebar Navigation --- */}
      <aside className="w-64 bg-indigo-900 text-white flex flex-col">
        <div className="p-6 text-2xl font-bold tracking-tight border-b border-indigo-800">
          EDU<span className="text-indigo-400">Portal</span>
        </div>
        <nav className="flex-1 mt-4">
          <NavItem icon={<LayoutDashboard size={20}/>} label="Overview" active />
          <NavItem icon={<BookOpen size={20}/>} label="My Courses" />
          <NavItem icon={<GraduationCap size={20}/>} label="Grades & GPA" />
          <NavItem icon={<Calendar size={20}/>} label="Schedule" />
          <NavItem icon={<CreditCard size={20}/>} label="Billing" />
        </nav>
        <div className="p-4 border-t border-indigo-800">
          <button className="flex items-center space-x-2 text-indigo-300 hover:text-white transition">
            <LogOut size={18}/> <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* --- Main Content Area --- */}
      <main className="flex-1 flex flex-col overflow-y-auto">
        {/* Top Header */}
        <header className="h-16 bg-white border-b px-8 flex items-center justify-between sticky top-0 z-10">
          <div className="flex bg-gray-100 rounded-lg px-3 py-1.5 w-80">
            <Search className="text-gray-400 mr-2" size={18} />
            <input type="text" placeholder="Search portal..." className="bg-transparent outline-none text-sm w-full" />
          </div>
          <div className="flex items-center gap-6">
            <div className="relative cursor-pointer">
              <Bell size={22} className="text-gray-600" />
              <span className="absolute -top-1 -right-1 bg-red-500 h-4 w-4 rounded-full text-[10px] flex items-center justify-center text-white">3</span>
            </div>
            <div className="flex items-center gap-3 border-l pl-6">
              <div className="text-right">
                <p className="text-sm font-semibold text-gray-800">{user.name}</p>
                <p className="text-xs text-gray-500">ID: {user.id}</p>
              </div>
              <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">
                JS
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Body */}
        <div className="p-8 max-w-7xl w-full mx-auto">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
            <p className="text-gray-500 mt-1">Welcome back! Here is what's happening with your studies.</p>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <StatCard label="Current GPA" value="3.82" trend="+0.12 this semester" />
            <StatCard label="Credits Earned" value="84 / 120" progress={70} />
            <StatCard label="Attendance" value="94%" trend="Excellent" color="text-green-600" />
          </div>

          {/* Content Split */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Upcoming Classes */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-bold text-gray-800 mb-4">Today's Schedule</h3>
              <div className="space-y-4">
                <ScheduleItem time="10:00 AM" subject="Advanced React Patterns" room="Lab 402" instructor="Dr. Aris" />
                <ScheduleItem time="01:30 PM" subject="Database Systems" room="Hall B" instructor="Prof. Sarah" />
                <ScheduleItem time="04:00 PM" subject="UI/UX Design" room="Online" instructor="Sarah Jenkins" />
              </div>
            </div>

            {/* Notifications/Tasks */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="font-bold text-gray-800 mb-4">Deadlines</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 text-sm">
                  <span className="h-2 w-2 rounded-full bg-red-500"></span>
                  <span className="flex-1">Math Assignment</span>
                  <span className="text-gray-400 font-medium">2h left</span>
                </li>
                <li className="flex items-center gap-3 text-sm">
                  <span className="h-2 w-2 rounded-full bg-orange-400"></span>
                  <span className="flex-1">History Essay</span>
                  <span className="text-gray-400 font-medium">Tomorrow</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

// --- Sub-components for Cleanliness ---

const NavItem = ({ icon, label, active = false }) => (
  <div className={`flex items-center space-x-3 py-3 px-6 cursor-pointer transition-colors ${active ? 'bg-indigo-800 border-l-4 border-indigo-400 text-white' : 'text-indigo-200 hover:bg-indigo-800 hover:text-white'}`}>
    {icon}
    <span className="font-medium">{label}</span>
  </div>
);

const StatCard = ({ label, value, trend, progress }) => (
  <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
    <p className="text-sm text-gray-500 font-medium uppercase tracking-wider">{label}</p>
    <h2 className="text-3xl font-bold mt-2 text-gray-900">{value}</h2>
    {trend && <p className="text-xs mt-2 text-indigo-600 font-semibold">{trend}</p>}
    {progress && (
      <div className="w-full bg-gray-100 h-2 rounded-full mt-4">
        <div className="bg-indigo-600 h-2 rounded-full" style={{ width: `${progress}%` }}></div>
      </div>
    )}
  </div>
);

const ScheduleItem = ({ time, subject, room, instructor }) => (
  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
    <div className="flex gap-4 items-center">
      <div className="text-center min-w-[80px]">
        <p className="text-xs font-bold text-indigo-600 uppercase">{time}</p>
      </div>
      <div>
        <h4 className="font-bold text-gray-800">{subject}</h4>
        <p className="text-xs text-gray-500">{instructor} • {room}</p>
      </div>
    </div>
    <button className="text-xs bg-white border border-gray-300 px-3 py-1 rounded hover:bg-white shadow-sm">Details</button>
  </div>
);

export default Dashboard;   