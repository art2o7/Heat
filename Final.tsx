import React, { useState, useEffect } from 'react';
import { Send, Plus, Trash2, TrendingDown, Flame, Dumbbell, MessageSquare, Upload, Zap, LogOut, Link2, Activity, Menu, X, Check, Home, Gamepad2, Heart, Settings, Calendar, BarChart3, Wind, Target } from 'lucide-react';

export default function AIHealthTrainerApp() {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem('healthAppUsers');
    return saved ? JSON.parse(saved) : [];
  });
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  const [profileStep, setProfileStep] = useState(0);
  const [profileData, setProfileData] = useState({
    gender: '',
    age: 25,
    currentWeight: 97,
    targetWeight: 55,
    activityLevel: 'moderate',
    allergies: '',
    injuries: ''
  });

  useEffect(() => {
    localStorage.setItem('healthAppUsers', JSON.stringify(users));
  }, [users]);

  const handleRegister = () => {
    if (!name || !email || !password) {
      alert('กรุณากรอกข้อมูลให้ครบ');
      return;
    }
    if (users.find(u => u.email === email)) {
      alert('อีเมลนี้มีการสมัครแล้ว');
      return;
    }

    const newUser = {
      id: Date.now(),
      name,
      email,
      password,
      ...profileData,
      course: null,
      selectedCourse: null,
      startDate: new Date().toISOString().split('T')[0],
      weights: [{ date: new Date().toISOString().split('T')[0], weight: profileData.currentWeight }],
      mealPhotos: [],
      exercises: [],
      chatHistory: [],
      pets: [],
      mealLog: [],
      gameScores: {},
      zswiftConnected: false,
      zswiftToken: null,
      // Fitness App Connections
      zwiftConnected: false,
      zwiftToken: null,
      zwiftStats: { distance: 0, calories: 0, time: 0 },
      activityRingConnected: false,
      activityRingToken: null,
      activityRingStats: { moves: 0, exercise: 0, stand: 0 },
      // Course System
      coursesCompleted: [],
      courseProgress: {}
    };

    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    setEmail('');
    setPassword('');
    setName('');
    setProfileStep(0);
    setProfileData({
      gender: '',
      age: 25,
      currentWeight: 97,
      targetWeight: 55,
      activityLevel: 'moderate',
      allergies: '',
      injuries: ''
    });
  };

  const handleLogin = () => {
    if (!email || !password) {
      alert('กรุณากรอกอีเมลและรหัสผ่าน');
      return;
    }

    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user);
      setEmail('');
      setPassword('');
    } else {
      alert('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setAuthMode('login');
  };

  if (!currentUser) {
    if (authMode === 'register' && profileStep < 6) {
      return <ProfileSetupPage 
        profileStep={profileStep}
        setProfileStep={setProfileStep}
        profileData={profileData}
        setProfileData={setProfileData}
        name={name}
        setName={setName}
        email={email}
        setEmail={setEmail}
        password={password}
        setPassword={setPassword}
        onRegister={handleRegister}
        setAuthMode={setAuthMode}
      />;
    }

    return <LoginPage 
      authMode={authMode} 
      setAuthMode={setAuthMode}
      email={email}
      setEmail={setEmail}
      password={password}
      setPassword={setPassword}
      name={name}
      setName={setName}
      onRegister={handleRegister}
      onLogin={handleLogin}
      setProfileStep={setProfileStep}
    />;
  }

  return <MainApp user={currentUser} setUser={setCurrentUser} users={users} setUsers={setUsers} onLogout={handleLogout} />;
}

// Login Page with Password Example
function LoginPage({ authMode, setAuthMode, email, setEmail, password, setPassword, name, setName, onRegister, onLogin, setProfileStep }) {
  if (authMode === 'register') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-500 via-blue-500 to-green-500 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
          <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">สมัครสมาชิก</h1>
          <p className="text-gray-600 text-center mb-6">สร้างบัญชีใหม่เพื่อเริ่มต้น</p>
          
          <div className="space-y-4">
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="ชื่อของคุณ" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none" />
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="อีเมล" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none" />
            <div>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="รหัสผ่าน" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none" />
              <p className="text-xs text-gray-500 mt-2">💡 ตัวอย่าง: Health@2024</p>
            </div>
          </div>

          <button onClick={() => { setProfileStep(1); }} className="w-full mt-6 bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition">
            ถัดไป →
          </button>

          <p className="text-center text-gray-600 mt-4">
            มีบัญชีแล้ว? 
            <button onClick={() => setAuthMode('login')} className="text-emerald-600 font-bold ml-1 hover:underline">
              เข้าสู่ระบบ
            </button>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-500 via-blue-500 to-green-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">💪 Health Trainer</h1>
        <p className="text-gray-600 text-center mb-6">ลดน้ำหนักอย่างมีศาสตร์</p>
        
        <div className="space-y-4">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="อีเมล" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none" />
          <div>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="รหัสผ่าน" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none" />
            <p className="text-xs text-gray-500 mt-2">💡 ตัวอย่าง: Health@2024</p>
          </div>
        </div>

        <button onClick={onLogin} className="w-full mt-6 bg-emerald-600 text-white py-3 rounded-xl font-bold hover:bg-emerald-700 transition">
          เข้าสู่ระบบ
        </button>

        <p className="text-center text-gray-600 mt-4">
          ยังไม่มีบัญชี? 
          <button onClick={() => setAuthMode('register')} className="text-emerald-600 font-bold ml-1 hover:underline">
            สมัครสมาชิก
          </button>
        </p>
      </div>
    </div>
  );
}

// Profile Setup
function ProfileSetupPage({ profileStep, setProfileStep, profileData, setProfileData, name, setName, email, setEmail, password, setPassword, onRegister, setAuthMode }) {
  const steps = [
    {
      title: 'ข้อมูลพื้นฐาน',
      description: 'กรอกชื่อ อีเมล รหัสผ่าน',
      component: (
        <div className="space-y-4">
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="ชื่อของคุณ" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none text-lg" />
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="อีเมล" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none text-lg" />
          <div>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="รหัสผ่าน" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none text-lg" />
            <p className="text-xs text-gray-500 mt-2">💡 ตัวอย่าง: Health@2024</p>
          </div>
        </div>
      )
    },
    {
      title: 'เพศและอายุ',
      description: 'เลือกเพศและบอกอายุของคุณ',
      component: (
        <div className="space-y-4">
          <div className="flex gap-4">
            <label className="flex-1 p-4 border-2 cursor-pointer rounded-xl transition" style={{borderColor: profileData.gender === 'male' ? '#10b981' : '#d1d5db'}}>
              <input type="radio" name="gender" value="male" checked={profileData.gender === 'male'} onChange={(e) => setProfileData({...profileData, gender: e.target.value})} className="mr-2" />
              <span className="text-2xl">👨 ชาย</span>
            </label>
            <label className="flex-1 p-4 border-2 cursor-pointer rounded-xl transition" style={{borderColor: profileData.gender === 'female' ? '#10b981' : '#d1d5db'}}>
              <input type="radio" name="gender" value="female" checked={profileData.gender === 'female'} onChange={(e) => setProfileData({...profileData, gender: e.target.value})} className="mr-2" />
              <span className="text-2xl">👩 หญิง</span>
            </label>
          </div>
          <div>
            <label className="block text-gray-700 font-bold mb-2">อายุ: {profileData.age} ปี</label>
            <input type="range" min="15" max="80" value={profileData.age} onChange={(e) => setProfileData({...profileData, age: parseInt(e.target.value)})} className="w-full" />
          </div>
        </div>
      )
    },
    {
      title: 'น้ำหนัก',
      description: 'บอกน้ำหนักปัจจุบันและเป้าหมาย',
      component: (
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 font-bold mb-2">น้ำหนักปัจจุบัน: {profileData.currentWeight} กก.</label>
            <input type="range" min="40" max="150" value={profileData.currentWeight} onChange={(e) => setProfileData({...profileData, currentWeight: parseInt(e.target.value)})} className="w-full" />
          </div>
          <div>
            <label className="block text-gray-700 font-bold mb-2">เป้าหมายน้ำหนัก: {profileData.targetWeight} กก.</label>
            <input type="range" min="40" max="150" value={profileData.targetWeight} onChange={(e) => setProfileData({...profileData, targetWeight: parseInt(e.target.value)})} className="w-full" />
          </div>
          <div className="bg-emerald-100 p-4 rounded-xl">
            <p className="text-gray-700"><span className="font-bold">ต้องลดน้ำหนัก:</span> {profileData.currentWeight - profileData.targetWeight} กก.</p>
          </div>
        </div>
      )
    },
    {
      title: 'ระดับการออกกำลัง',
      description: 'เลือกระดับกิจกรรม',
      component: (
        <div className="space-y-3">
          {['sedentary', 'light', 'moderate', 'active', 'veryActive'].map((level, i) => (
            <label key={i} className="flex p-4 border-2 cursor-pointer rounded-xl transition" style={{borderColor: profileData.activityLevel === level ? '#10b981' : '#d1d5db'}}>
              <input type="radio" name="activity" value={level} checked={profileData.activityLevel === level} onChange={(e) => setProfileData({...profileData, activityLevel: e.target.value})} className="mr-3" />
              <span className="text-gray-700">
                {level === 'sedentary' && '🛋️ นั่งเยอะ (ไม่ออกกำลัง)'}
                {level === 'light' && '🚶 เบา (ออกกำลัง 1-3 วัน/สัปดาห์)'}
                {level === 'moderate' && '🏃 ปานกลาง (ออกกำลัง 3-5 วัน/สัปดาห์)'}
                {level === 'active' && '💪 ออกกำลังหนัก (6-7 วัน/สัปดาห์)'}
                {level === 'veryActive' && '🔥 ออกกำลังหนักมากและฝึกเสริม'}
              </span>
            </label>
          ))}
        </div>
      )
    },
    {
      title: 'อาการแพ้และการบาดเจ็บ',
      description: 'บอกสิ่งที่ต้องหลีกเลี่ยง',
      component: (
        <div className="space-y-4">
          <div>
            <label className="block text-gray-700 font-bold mb-2">อาการแพ้อาหาร (ถ้ามี):</label>
            <textarea value={profileData.allergies} onChange={(e) => setProfileData({...profileData, allergies: e.target.value})} placeholder="เช่น สัก ดอกพิมพ์ กุ้ง" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none" rows="3" />
          </div>
          <div>
            <label className="block text-gray-700 font-bold mb-2">อาการบาดเจ็บหรือข้อจำกัด (ถ้ามี):</label>
            <textarea value={profileData.injuries} onChange={(e) => setProfileData({...profileData, injuries: e.target.value})} placeholder="เช่น ปวดหลัง ข้ออักเสบ" className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-emerald-500 focus:outline-none" rows="3" />
          </div>
        </div>
      )
    },
    {
      title: 'เสร็จสิ้น!',
      description: 'ตรวจสอบข้อมูลและสำเร็จการสมัคร',
      component: (
        <div className="space-y-4 text-gray-700">
          <div className="bg-emerald-50 p-4 rounded-xl">
            <p><span className="font-bold">ชื่อ:</span> {name}</p>
            <p><span className="font-bold">อีเมล:</span> {email}</p>
            <p><span className="font-bold">เพศ:</span> {profileData.gender === 'male' ? '👨 ชาย' : '👩 หญิง'}</p>
            <p><span className="font-bold">อายุ:</span> {profileData.age} ปี</p>
            <p><span className="font-bold">น้ำหนักปัจจุบัน:</span> {profileData.currentWeight} กก.</p>
            <p><span className="font-bold">เป้าหมาย:</span> {profileData.targetWeight} กก.</p>
            <p><span className="font-bold">เวลาลดให้ถึงเป้าหมาย:</span> 3-12 เดือน</p>
          </div>
        </div>
      )
    }
  ];

  const step = steps[profileStep];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-500 via-blue-500 to-green-500 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="mb-6">
          <div className="flex gap-2 mb-4">
            {steps.map((_, i) => (
              <div key={i} className={`flex-1 h-2 rounded-full transition ${i <= profileStep ? 'bg-emerald-600' : 'bg-gray-300'}`}></div>
            ))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{step.title}</h2>
          <p className="text-gray-600">{step.description}</p>
        </div>

        <div className="my-6">
          {step.component}
        </div>

        <div className="flex gap-4">
          {profileStep > 0 && (
            <button
              onClick={() => setProfileStep(profileStep - 1)}
              className="flex-1 px-4 py-3 bg-gray-300 text-gray-900 rounded-xl font-bold hover:bg-gray-400 transition"
            >
              ← ย้อนกลับ
            </button>
          )}
          {profileStep < steps.length - 1 && (
            <button
              onClick={() => {
                if (profileStep === 0 && (!name || !email || !password)) {
                  alert('กรุณากรอกข้อมูลให้ครบ');
                  return;
                }
                if (profileStep === 1 && !profileData.gender) {
                  alert('กรุณาเลือกเพศ');
                  return;
                }
                setProfileStep(profileStep + 1);
              }}
              className="flex-1 px-4 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition"
            >
              ถัดไป →
            </button>
          )}
          {profileStep === steps.length - 1 && (
            <button
              onClick={onRegister}
              className="flex-1 px-4 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition"
            >
              ✓ สำเร็จการสมัคร
            </button>
          )}
        </div>

        {profileStep === 0 && (
          <p className="text-center text-gray-600 mt-4 text-sm">
            มีบัญชีแล้ว? 
            <button onClick={() => setAuthMode('login')} className="text-emerald-600 font-bold ml-1 hover:underline">
              เข้าสู่ระบบ
            </button>
          </p>
        )}
      </div>
    </div>
  );
}

// Main App
function MainApp({ user, setUser, users, setUsers, onLogout }) {
  const [activeTab, setActiveTab] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-emerald-600 to-emerald-700 text-white transition-all duration-300 fixed left-0 top-0 h-screen flex flex-col p-4 overflow-y-auto`}>
        <div className="flex items-center justify-between mb-8">
          {sidebarOpen && <h1 className="text-2xl font-bold">💪 Health</h1>}
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-emerald-500 rounded-lg">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <div className="flex-1 space-y-2">
          {[
            { id: 'home', label: 'หน้าแรก', icon: Home },
            { id: 'meals', label: 'อาหาร', icon: Flame },
            { id: 'exercise', label: 'ออกกำลัง', icon: Dumbbell },
            { id: 'progress', label: 'ความเคลื่อนไหว', icon: TrendingDown },
            { id: 'chat', label: 'แชท AI', icon: MessageSquare },
            { id: 'games', label: 'เกมส์', icon: Gamepad2 },
            { id: 'zswift', label: 'ZSwift', icon: Zap },
            { id: 'settings', label: 'ตั้งค่า', icon: Settings }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition ${activeTab === item.id ? 'bg-white text-emerald-600' : 'hover:bg-emerald-500'}`}
            >
              <item.icon size={20} />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          ))}
        </div>

        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-emerald-500 transition mt-auto"
        >
          <LogOut size={20} />
          {sidebarOpen && <span>ออกจากระบบ</span>}
        </button>
      </div>

      {/* Main Content */}
      <div className={`${sidebarOpen ? 'ml-64' : 'ml-20'} flex-1 transition-all duration-300`}>
        <div className="p-8">
          {activeTab === 'home' && <HomeTab user={user} setUser={setUser} users={users} setUsers={setUsers} />}
          {activeTab === 'meals' && <MealsTab user={user} setUser={setUser} users={users} setUsers={setUsers} />}
          {activeTab === 'exercise' && <ExerciseTab user={user} setUser={setUser} users={users} setUsers={setUsers} />}
          {activeTab === 'progress' && <ProgressTab user={user} />}
          {activeTab === 'chat' && <ChatTab user={user} setUser={setUser} users={users} setUsers={setUsers} />}
          {activeTab === 'games' && <GamesTab user={user} setUser={setUser} users={users} setUsers={setUsers} />}
          {activeTab === 'zswift' && <ZSwiftTab user={user} setUser={setUser} users={users} setUsers={setUsers} />}
          {activeTab === 'settings' && <SettingsTab user={user} setUser={setUser} users={users} setUsers={setUsers} />}
        </div>
      </div>
    </div>
  );
}

// Home Tab
function HomeTab({ user, setUser, users, setUsers }) {
  const [showCourses, setShowCourses] = useState(!user.selectedCourse);
  
  const courses = [
    {
      id: 1,
      name: 'Quick Start',
      duration: '3 เดือน',
      intensity: '⭐ เบา',
      targetLoss: '5-7 กก.',
      difficulty: 'ง่าย',
      color: 'emerald',
      icon: '🟢',
      description: 'สำหรับผู้เริ่มต้น - ลดน้ำหนักอย่างค่อย ๆ',
      requirements: {
        diet: '1500-1800 แคลอรี่/วัน',
        exercise: '20-30 นาที/วัน 3 วัน/สัปดาห์',
        water: '2 ลิตร/วัน'
      },
      meals: 3,
      exerciseDays: 3,
      dailyCalories: 1600,
      weeklyWeightLoss: '0.5-0.7 กก./สัปดาห์'
    },
    {
      id: 2,
      name: 'Balanced Plan',
      duration: '4-5 เดือน',
      intensity: '⭐⭐ ปานกลาง',
      targetLoss: '8-12 กก.',
      difficulty: 'ปานกลาง',
      color: 'blue',
      icon: '🔵',
      description: 'สมดุล - ออกกำลังและอาหารเหมาะสม',
      requirements: {
        diet: '1300-1600 แคลอรี่/วัน',
        exercise: '30-45 นาที/วัน 4 วัน/สัปดาห์',
        water: '2.5 ลิตร/วัน'
      },
      meals: 4,
      exerciseDays: 4,
      dailyCalories: 1450,
      weeklyWeightLoss: '0.8-1.2 กก./สัปดาห์'
    },
    {
      id: 3,
      name: 'Power Start',
      duration: '5-6 เดือน',
      intensity: '⭐⭐⭐ ปานกลาง-หนัก',
      targetLoss: '15-20 กก.',
      difficulty: 'ค่อนข้างหนัก',
      color: 'orange',
      icon: '🟠',
      description: 'พลังเต็มที่ - ผลลัพธ์ที่เห็นได้ชัด',
      requirements: {
        diet: '1200-1500 แคลอรี่/วัน',
        exercise: '45-60 นาที/วัน 5 วัน/สัปดาห์',
        water: '3 ลิตร/วัน'
      },
      meals: 4,
      exerciseDays: 5,
      dailyCalories: 1350,
      weeklyWeightLoss: '1.2-1.5 กก./สัปดาห์'
    },
    {
      id: 4,
      name: 'Extreme Fit',
      duration: '6-7 เดือน',
      intensity: '⭐⭐⭐⭐ หนัก',
      targetLoss: '20-28 กก.',
      difficulty: 'หนักมาก',
      color: 'red',
      icon: '🔴',
      description: 'ท้าทาย - สำหรับผู้มุ่งมั่น',
      requirements: {
        diet: '1000-1300 แคลอรี่/วัน',
        exercise: '60-90 นาที/วัน 6 วัน/สัปดาห์',
        water: '3.5 ลิตร/วัน'
      },
      meals: 4,
      exerciseDays: 6,
      dailyCalories: 1150,
      weeklyWeightLoss: '1.5-2 กก./สัปดาห์'
    },
    {
      id: 5,
      name: 'Beast Mode',
      duration: '7-8 เดือน',
      intensity: '⭐⭐⭐⭐⭐ หนักมากจริง',
      targetLoss: '25-35 กก.',
      difficulty: 'ท้าทายสุด',
      color: 'purple',
      icon: '🟣',
      description: 'ระดับสูงสุด - ผลลัพธ์ที่เหลือบ้าง',
      requirements: {
        diet: '950-1200 แคลอรี่/วัน',
        exercise: '90-120 นาที/วัน 7 วัน/สัปดาห์',
        water: '4 ลิตร/วัน'
      },
      meals: 5,
      exerciseDays: 7,
      dailyCalories: 1075,
      weeklyWeightLoss: '2-2.5 กก./สัปดาห์'
    },
    {
      id: 6,
      name: 'Slim Fast',
      duration: '3-4 เดือน',
      intensity: '⭐⭐⭐ ปานกลาง-หนัก',
      targetLoss: '10-15 กก.',
      difficulty: 'ค่อนข้างหนัก',
      color: 'pink',
      icon: '🩷',
      description: 'รวดเร็ว - ลดน้ำหนักไว',
      requirements: {
        diet: '1200-1400 แคลอรี่/วัน',
        exercise: '40-50 นาที/วัน 5 วัน/สัปดาห์',
        water: '3 ลิตร/วัน'
      },
      meals: 3,
      exerciseDays: 5,
      dailyCalories: 1300,
      weeklyWeightLoss: '1-1.5 กก./สัปดาห์'
    },
    {
      id: 7,
      name: 'Lean Machine',
      duration: '8-9 เดือน',
      intensity: '⭐⭐⭐⭐ หนัก',
      targetLoss: '30-40 กก.',
      difficulty: 'หนักมากเป็นระยะยาว',
      color: 'cyan',
      icon: '🔷',
      description: 'ระยะยาว - โฟกัสจริง',
      requirements: {
        diet: '1100-1350 แคลอรี่/วัน',
        exercise: '60-75 นาที/วัน 6 วัน/สัปดาห์',
        water: '3.5 ลิตร/วัน'
      },
      meals: 4,
      exerciseDays: 6,
      dailyCalories: 1225,
      weeklyWeightLoss: '1.2-1.8 กก./สัปดาห์'
    },
    {
      id: 8,
      name: 'Transformation',
      duration: '9-10 เดือน',
      intensity: '⭐⭐⭐⭐ หนัก',
      targetLoss: '35-45 กก.',
      difficulty: 'หนักค่อนข้างนาน',
      color: 'indigo',
      icon: '🟦',
      description: 'เปลี่ยนแปลง - พลิกชีวิตใหม่',
      requirements: {
        diet: '1000-1250 แคลอรี่/วัน',
        exercise: '60-80 นาที/วัน 6-7 วัน/สัปดาห์',
        water: '4 ลิตร/วัน'
      },
      meals: 4,
      exerciseDays: 6,
      dailyCalories: 1125,
      weeklyWeightLoss: '1.5-2 กก./สัปดาห์'
    },
    {
      id: 9,
      name: 'Ultra Deep',
      duration: '10-11 เดือน',
      intensity: '⭐⭐⭐⭐⭐ หนักสุด',
      targetLoss: '40-50 กก.',
      difficulty: 'หนักสุด',
      color: 'slate',
      icon: '⬛',
      description: 'ลึกสุด - ผลลัพธ์สูงสุด',
      requirements: {
        diet: '900-1100 แคลอรี่/วัน',
        exercise: '90-120 นาที/วัน 7 วัน/สัปดาห์',
        water: '4.5 ลิตร/วัน'
      },
      meals: 5,
      exerciseDays: 7,
      dailyCalories: 1000,
      weeklyWeightLoss: '2-2.5 กก./สัปดาห์'
    },
    {
      id: 10,
      name: 'Complete Body',
      duration: '11-12 เดือน',
      intensity: '⭐⭐⭐⭐⭐ หนักสุด',
      targetLoss: '45-60 กก.',
      difficulty: 'ท้าทายสูงสุด',
      color: 'stone',
      icon: '🖤',
      description: 'ครบสมบูรณ์ - ผลลัพธ์สูงสุด',
      requirements: {
        diet: '800-1000 แคลอรี่/วัน',
        exercise: '120-150 นาที/วัน 7 วัน/สัปดาห์',
        water: '5 ลิตร/วัน'
      },
      meals: 5,
      exerciseDays: 7,
      dailyCalories: 900,
      weeklyWeightLoss: '2.2-2.8 กก./สัปดาห์'
    }
  ];

  const handleSelectCourse = (course) => {
    const updatedUser = {
      ...user,
      selectedCourse: course.id,
      course: course
    };
    setUser(updatedUser);
    setUsers(users.map(u => u.id === user.id ? updatedUser : u));
    setShowCourses(false);
  };

  const startDate = user.startDate ? new Date(user.startDate) : null;
  const today = new Date();
  const daysElapsed = startDate ? Math.floor((today - startDate) / (1000 * 60 * 60 * 24)) : 0;
  const currentWeight = user.weights && user.weights.length > 0 ? user.weights[user.weights.length - 1].weight : user.currentWeight;
  const course = user.course;

  if (showCourses) {
    return (
      <div className="space-y-6">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">🎯 เลือกโปรแกรมลดน้ำหนัก</h1>
          <p className="text-gray-600 mb-6">เลือกโปรแกรมที่เหมาะสมกับความพร้อมของคุณ</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.map((c) => (
              <div
                key={c.id}
                onClick={() => handleSelectCourse(c)}
                className={`p-6 rounded-xl cursor-pointer hover:shadow-lg transition border-2 border-${c.color}-200 bg-${c.color}-50`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-3xl mb-2">{c.icon}</p>
                    <h3 className="text-lg font-bold text-gray-900">{c.name}</h3>
                  </div>
                </div>
                
                <div className="space-y-2 text-sm text-gray-700 mb-4">
                  <p><span className="font-bold">⏱️ ระยะเวลา:</span> {c.duration}</p>
                  <p><span className="font-bold">🔥 ความเข้มข้น:</span> {c.intensity}</p>
                  <p><span className="font-bold">📉 ลดน้ำหนัก:</span> {c.targetLoss}</p>
                  <p><span className="font-bold">📊 โปรตีน:</span> {c.weeklyWeightLoss}</p>
                </div>

                <div className="p-3 bg-white rounded-lg text-xs text-gray-600 mb-4">
                  <p>• แคลอรี่: {c.dailyCalories} kcal/วัน</p>
                  <p>• ออกกำลัง: {c.exerciseDays} วัน/สัปดาห์</p>
                  <p>• มื้ออาหาร: {c.meals} มื้อ/วัน</p>
                </div>

                <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-lg transition text-sm">
                  เลือก
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Course Header */}
      <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-2xl shadow-lg p-8 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">💪 {course?.name || 'โปรแกรมลดน้ำหนัก'}</h1>
            <p className="text-emerald-100 mb-4">{course?.description || 'เลือกโปรแกรมเพื่อเริ่มต้น'}</p>
            <div className="flex gap-4 text-sm">
              <span>🎯 {course?.targetLoss || '-'}</span>
              <span>⏱️ {course?.duration || '-'}</span>
              <span>🔥 {course?.intensity || '-'}</span>
            </div>
          </div>
          <button
            onClick={() => setShowCourses(true)}
            className="bg-white text-emerald-600 font-bold px-4 py-2 rounded-lg hover:bg-emerald-50 transition"
          >
            เปลี่ยนโปรแกรม
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <p className="text-sm text-gray-600 mb-2">น้ำหนักปัจจุบัน</p>
          <p className="text-3xl font-bold text-emerald-600">{currentWeight.toFixed(1)}</p>
          <p className="text-xs text-gray-500">กก.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <p className="text-sm text-gray-600 mb-2">เป้าหมาย</p>
          <p className="text-3xl font-bold text-blue-600">{user.targetWeight}</p>
          <p className="text-xs text-gray-500">กก.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <p className="text-sm text-gray-600 mb-2">ลดแล้ว</p>
          <p className="text-3xl font-bold text-orange-600">{(user.currentWeight - currentWeight).toFixed(1)}</p>
          <p className="text-xs text-gray-500">กก.</p>
        </div>
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center">
          <p className="text-sm text-gray-600 mb-2">เหลืออีก</p>
          <p className="text-3xl font-bold text-purple-600">{(currentWeight - user.targetWeight).toFixed(1)}</p>
          <p className="text-xs text-gray-500">กก.</p>
        </div>
      </div>

      {/* Course Requirements */}
      {course && (
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">📋 ข้อกำหนดของโปรแกรม</h2>
          
          <div className="grid md:grid-cols-3 gap-6 mb-6">
            <div className="p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
              <p className="font-bold text-gray-900 mb-2">🍽️ อาหาร</p>
              <p className="text-sm text-gray-700">{course.requirements.diet}</p>
              <p className="text-xs text-gray-600 mt-2">• {course.meals} มื้อต่อวัน</p>
            </div>

            <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded-lg">
              <p className="font-bold text-gray-900 mb-2">🏃 ออกกำลัง</p>
              <p className="text-sm text-gray-700">{course.requirements.exercise}</p>
              <p className="text-xs text-gray-600 mt-2">• {course.exerciseDays} วันต่อสัปดาห์</p>
            </div>

            <div className="p-4 bg-cyan-50 border-l-4 border-cyan-500 rounded-lg">
              <p className="font-bold text-gray-900 mb-2">💧 ดื่มน้ำ</p>
              <p className="text-sm text-gray-700">{course.requirements.water}</p>
              <p className="text-xs text-gray-600 mt-2">• สม่ำเสมอตลอดวัน</p>
            </div>
          </div>

          <div className="p-4 bg-emerald-50 border-l-4 border-emerald-500 rounded-lg mb-6">
            <p className="font-bold text-gray-900 mb-2">📈 ผลลัพธ์ที่คาดหวัง</p>
            <p className="text-gray-700">ลดน้ำหนัก <span className="font-bold text-emerald-600">{course.weeklyWeightLoss}</span> ต่อสัปดาห์</p>
          </div>
        </div>
      )}

      {/* Daily Checklist */}
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">📋 สิ่งที่ต้องทำวันนี้</h2>
        <div className="space-y-3">
          <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl">
            <input type="checkbox" className="w-6 h-6 cursor-pointer" />
            <span className="text-gray-700">บันทึกน้ำหนัก</span>
          </div>
          <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl">
            <input type="checkbox" className="w-6 h-6 cursor-pointer" />
            <span className="text-gray-700">กินอาหารสุขภาพ {course?.meals || 3} มื้อ</span>
          </div>
          <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl">
            <input type="checkbox" className="w-6 h-6 cursor-pointer" />
            <span className="text-gray-700">ออกกำลัง {course?.requirements.exercise || '30 นาที'}</span>
          </div>
          <div className="flex items-center gap-4 p-4 bg-emerald-50 rounded-xl">
            <input type="checkbox" className="w-6 h-6 cursor-pointer" />
            <span className="text-gray-700">ดื่มน้ำ {course?.requirements.water || '2 ลิตร'}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Meals Tab with Easy Recipes
function MealsTab({ user, setUser, users, setUsers }) {
  const [showAddMeal, setShowAddMeal] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imageAnalysis, setImageAnalysis] = useState(null);

  // ตารางอาหารง่าย ๆ
  const easyRecipes = [
    {
      id: 1,
      name: 'ไข่ต้ม',
      thai: 'ไข่ต้ม',
      cal: '70-80',
      protein: '6g',
      carbs: '0.6g',
      fat: '5g',
      ingredients: ['ไข่ไก่', 'เกลือ', 'น้ำ'],
      time: '10 นาที',
      difficulty: 'ง่ายมาก',
      instructions: '1. นำน้ำมาต้ม\n2. ใส่ไข่ลงไป\n3. รอ 10 นาที\n4. นำออกและแกะเปลือก',
      emoji: '🥚'
    },
    {
      id: 2,
      name: 'ไข่ตุ๋น',
      thai: 'ไข่ตุ๋น',
      cal: '80-90',
      protein: '8g',
      carbs: '1g',
      fat: '6g',
      ingredients: ['ไข่ไก่', 'น้ำสต็อก', 'เกลือ', 'พริกไทย'],
      time: '15 นาที',
      difficulty: 'ง่าย',
      instructions: '1. ตีไข่ให้เข้า\n2. เทน้ำสต็อกลงไป\n3. ปั่นให้เข้า\n4. นำไปตุ๋นด้วยไอน้ำ 15 นาที',
      emoji: '🍳'
    },
    {
      id: 3,
      name: 'หมูลวกน้ำปลา',
      thai: 'หมูลวกน้ำปลา',
      cal: '150-170',
      protein: '15g',
      carbs: '2g',
      fat: '9g',
      ingredients: ['หมูสด', 'พริกน้ำปลา', 'น้ำปลา', 'เกลือ', 'พริกไทย', 'น้ำมัน'],
      time: '20 นาที',
      difficulty: 'ง่าย',
      instructions: '1. นำหมูมาตัดเป็นชิ้น\n2. ทุบหมูให้บาง\n3. ทำพริกน้ำปลาให้ละเอียด\n4. ผัดหมูกับพริกน้ำปลาจนสุก',
      emoji: '🥘'
    },
    {
      id: 4,
      name: 'ไก่ย่างสูตรสุขภาพ',
      thai: 'ไก่ย่างสูตรสุขภาพ',
      cal: '165',
      protein: '31g',
      carbs: '0g',
      fat: '3.6g',
      ingredients: ['ไก่เนื้อสีขาว', 'น้ำมัน', 'กระเทียม', 'เกลือ', 'พริกไทย', 'มะนาว'],
      time: '25 นาที',
      difficulty: 'ง่าย',
      instructions: '1. ล้างไก่ให้สะอาด\n2. ทำน้ำพริกกระเทียม\n3. ท้ายไก่ให้สม่ำเสมอ\n4. ย่างบน Fire 12-15 นาที',
      emoji: '🍗'
    },
    {
      id: 5,
      name: 'ปลาทอดสูตรสุขภาพ',
      thai: 'ปลาทอด',
      cal: '180',
      protein: '20g',
      carbs: '2g',
      fat: '10g',
      ingredients: ['ปลา', 'แป้งข้าวโพด', 'น้ำมัน', 'เกลือ', 'พริกไทย', 'มะนาว'],
      time: '20 นาที',
      difficulty: 'ง่าย',
      instructions: '1. ล้างปลาให้สะอาด\n2. เลปแป้งให้ทั่ว\n3. ทอดในน้ำมันร้อน\n4. ตักให้สะเด็ดน้ำมัน',
      emoji: '🐟'
    },
    {
      id: 6,
      name: 'สลัดผักใบเขียว',
      thai: 'สลัดผัก',
      cal: '80-100',
      protein: '3g',
      carbs: '10g',
      fat: '4g',
      ingredients: ['ผักใบเขียว', 'มะเขือเทศ', 'สัปปะรด', 'น้ำมันมะกอก', 'น้ำส้มสายชู', 'เกลือ'],
      time: '10 นาที',
      difficulty: 'ง่ายมาก',
      instructions: '1. ล้างผักให้สะอาด\n2. ตัดผักให้เหมาะสม\n3. ผสมเครื่องปรุง\n4. คลุกเคล้าให้ทั่ว',
      emoji: '🥗'
    }
  ];

  // วัสถุดิบที่มี
  const allIngredients = [
    'ไข่ไก่', 'หมูสด', 'ไก่เนื้อสีขาว', 'ปลา', 'ผักใบเขียว', 'มะเขือเทศ', 'สัปปะรด',
    'พริกน้ำปลา', 'น้ำปลา', 'น้ำมัน', 'น้ำมันมะกอก', 'เกลือ', 'พริกไทย', 'กระเทียม', 'มะนาว', 'แป้งข้าวโพด', 'น้ำสต็อก'
  ];

  const analyzeImage = (image) => {
    // จำลองการวิเคราะห์ภาพ
    const possibleDishes = [
      { name: 'ไข่ต้ม', confidence: 85 },
      { name: 'ไข่ตุ๋น', confidence: 60 },
      { name: 'ไข่ไก่', confidence: 75 }
    ];
    
    // สุ่มความแม่นยำ
    const analysis = {
      detected: possibleDishes[Math.floor(Math.random() * 2)],
      cal: Math.floor(Math.random() * 200) + 100,
      confidence: Math.floor(Math.random() * 30) + 70,
      timestamp: new Date().toLocaleString('th-TH')
    };

    setImageAnalysis(analysis);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const imageData = event.target.result;
        setUploadedImage(imageData);
        analyzeImage(imageData);
      };
      reader.readAsDataURL(file);
    }
  };

  if (selectedRecipe) {
    const recipe = easyRecipes.find(r => r.id === selectedRecipe);
    return (
      <div className="space-y-6">
        <button
          onClick={() => setSelectedRecipe(null)}
          className="mb-4 px-4 py-2 bg-gray-300 rounded-lg font-bold hover:bg-gray-400"
        >
          ← ย้อนกลับ
        </button>

        <div className="bg-white rounded-2xl shadow-lg p-8">
          <div className="text-6xl text-center mb-4">{recipe.emoji}</div>
          <h1 className="text-3xl font-bold text-gray-900 mb-6 text-center">{recipe.name}</h1>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
            <div className="bg-emerald-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-600 mb-1">แคลอรี่</p>
              <p className="text-xl font-bold text-emerald-600">{recipe.cal}</p>
              <p className="text-xs text-gray-500">kcal</p>
            </div>
            <div className="bg-blue-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-600 mb-1">โปรตีน</p>
              <p className="text-xl font-bold text-blue-600">{recipe.protein}</p>
            </div>
            <div className="bg-orange-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-600 mb-1">คาร์บ</p>
              <p className="text-xl font-bold text-orange-600">{recipe.carbs}</p>
            </div>
            <div className="bg-purple-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-600 mb-1">ไขมัน</p>
              <p className="text-xl font-bold text-purple-600">{recipe.fat}</p>
            </div>
            <div className="bg-pink-100 rounded-xl p-4 text-center">
              <p className="text-xs text-gray-600 mb-1">เวลา</p>
              <p className="text-xl font-bold text-pink-600">{recipe.time}</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">📝 วัตถุดิบ</h2>
              <ul className="space-y-2">
                {recipe.ingredients.map((ing, i) => (
                  <li key={i} className="flex items-center gap-2 text-gray-700 p-2 bg-gray-50 rounded-lg">
                    <span className="text-emerald-600">✓</span> {ing}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">👨‍🍳 วิธีทำ</h2>
              <div className="space-y-2 text-gray-700 whitespace-pre-wrap p-4 bg-gray-50 rounded-lg">
                {recipe.instructions}
              </div>
            </div>
          </div>

          <div className="mt-8 p-4 bg-emerald-50 border-l-4 border-emerald-600 rounded">
            <p className="text-gray-700">
              <span className="font-bold">💡 ระดับความยาก:</span> {recipe.difficulty}
            </p>
          </div>

          <button
            onClick={() => {
              alert(`✅ เพิ่ม${recipe.name}ในแผนอาหารแล้ว!`);
              setSelectedRecipe(null);
            }}
            className="w-full mt-8 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition"
          >
            ✓ เพิ่มในแผนอาหาร
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">🍽️ แผนอาหารสุขภาพ</h1>

        {/* Upload Image Section */}
        <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-300">
          <h2 className="text-xl font-bold text-gray-900 mb-4">📸 วิเคราะห์รูปอาหาร</h2>
          <p className="text-gray-700 mb-4">ถ่ายรูปอาหารและวิธีทำ จะบอกคุณว่าเป็นอะไร ตรวจสอบแคลอรี่</p>
          
          <label className="block">
            <input
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <span className="inline-block w-full p-4 bg-white border-2 border-dashed border-blue-400 rounded-xl cursor-pointer hover:bg-blue-50 text-center">
              📷 คลิกเพื่ออัปโหลดรูปอาหาร
            </span>
          </label>

          {uploadedImage && (
            <div className="mt-4 space-y-4">
              <img src={uploadedImage} alt="Uploaded food" className="w-full max-h-64 object-cover rounded-lg" />
              {imageAnalysis && (
                <div className="p-4 bg-white rounded-lg border-2 border-green-400">
                  <p className="font-bold text-gray-900">✅ ผลการวิเคราะห์:</p>
                  <p className="text-gray-700 mt-2">ดูเหมือน: <span className="font-bold">{imageAnalysis.detected.name}</span></p>
                  <p className="text-gray-700">ความแม่นยำ: {imageAnalysis.confidence}%</p>
                  <p className="text-gray-700">แคลอรี่ประมาณ: {imageAnalysis.cal} kcal</p>
                  <p className="text-xs text-gray-500 mt-2">เวลา: {imageAnalysis.timestamp}</p>
                  <p className="text-sm text-yellow-700 mt-2">💡 ถ้าไม่ตรง ให้เลือกจากตารางอาหารด้านล่าง</p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Recipe Cards */}
        <h2 className="text-2xl font-bold text-gray-900 mb-4">🥚 เมนูอาหารง่าย ๆ ที่เพื่อสุขภาพ</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {easyRecipes.map((recipe) => (
            <div
              key={recipe.id}
              onClick={() => setSelectedRecipe(recipe.id)}
              className="bg-gradient-to-br from-emerald-50 to-blue-50 rounded-xl p-6 cursor-pointer hover:shadow-lg transition border-2 border-emerald-200"
            >
              <div className="text-5xl mb-3 text-center">{recipe.emoji}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{recipe.name}</h3>
              <div className="space-y-1 mb-4 text-sm text-gray-600">
                <p>⚡ {recipe.cal} kcal</p>
                <p>⏱️ {recipe.time}</p>
                <p>📊 {recipe.difficulty}</p>
              </div>
              <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 rounded-lg transition">
                ดูรายละเอียด
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Exercise Tab
function ExerciseTab({ user, setUser, users, setUsers }) {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 bg-white rounded-lg p-2 w-fit">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-lg font-bold transition ${
            activeTab === 'overview'
              ? 'bg-emerald-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          📊 ภาพรวม
        </button>
        <button
          onClick={() => setActiveTab('zwift')}
          className={`px-4 py-2 rounded-lg font-bold transition ${
            activeTab === 'zwift'
              ? 'bg-orange-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          🚴 Zwift
        </button>
        <button
          onClick={() => setActiveTab('activity')}
          className={`px-4 py-2 rounded-lg font-bold transition ${
            activeTab === 'activity'
              ? 'bg-red-600 text-white'
              : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          🎯 Activity Ring
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">🏃 โปรแกรมออกกำลัง</h1>
            <p className="text-gray-700 mb-6">เชื่อมต่อแอปการออกกำลังของคุณเพื่อติดตามความเคลื่อนไหว</p>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Zwift Card */}
              <div className="border-2 border-orange-300 rounded-xl p-6 bg-gradient-to-br from-orange-50 to-amber-50">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">🚴 Zwift</h1>
                    <p className="text-gray-600">Indoor Cycling Fitness</p>
                  </div>
                  <p className="text-4xl">🚴</p>
                </div>
                
                {user.zwiftConnected ? (
                  <div className="space-y-3">
                    <div className="bg-green-100 border border-green-400 rounded-lg p-3">
                      <p className="text-green-700 font-bold">✅ เชื่อมต่อแล้ว</p>
                    </div>
                    <div className="space-y-2 text-sm">
                      <p className="text-gray-700"><span className="font-bold">🚴 ระยะทาง:</span> {user.zwiftStats?.distance || 0} km</p>
                      <p className="text-gray-700"><span className="font-bold">🔥 แคลอรี่:</span> {user.zwiftStats?.calories || 0} kcal</p>
                      <p className="text-gray-700"><span className="font-bold">⏱️ เวลา:</span> {user.zwiftStats?.time || 0} นาที</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-600 mb-4">ยังไม่ได้เชื่อมต่อ Zwift</p>
                )}
              </div>

              {/* Activity Ring Card */}
              <div className="border-2 border-red-300 rounded-xl p-6 bg-gradient-to-br from-red-50 to-pink-50">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">🎯 Activity Ring</h2>
                    <p className="text-gray-600">Health Tracking</p>
                  </div>
                  <p className="text-4xl">🎯</p>
                </div>
                
                {user.activityRingConnected ? (
                  <div className="space-y-3">
                    <div className="bg-green-100 border border-green-400 rounded-lg p-3">
                      <p className="text-green-700 font-bold">✅ เชื่อมต่อแล้ว</p>
                    </div>
                    <div className="space-y-2 text-sm">
                      <p className="text-gray-700"><span className="font-bold">🔥 Moves (Calories):</span> {user.activityRingStats?.moves || 0}</p>
                      <p className="text-gray-700"><span className="font-bold">💪 Exercise:</span> {user.activityRingStats?.exercise || 0} นาที</p>
                      <p className="text-gray-700"><span className="font-bold">🧍 Stand:</span> {user.activityRingStats?.stand || 0} ชั่วโมง</p>
                    </div>
                  </div>
                ) : (
                  <p className="text-gray-600 mb-4">ยังไม่ได้เชื่อมต่อ Activity Ring</p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Zwift Tab */}
      {activeTab === 'zwift' && (
        <ZwiftExerciseTab user={user} setUser={setUser} users={users} setUsers={setUsers} />
      )}

      {/* Activity Ring Tab */}
      {activeTab === 'activity' && (
        <ActivityRingTab user={user} setUser={setUser} users={users} setUsers={setUsers} />
      )}
    </div>
  );
}

// Progress Tab
function ProgressTab({ user }) {
  const weights = user.weights || [];
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">📈 ความเคลื่อนไหว</h1>
      <div className="space-y-6">
        <div className="grid md:grid-cols-3 gap-4">
          <div className="bg-emerald-100 rounded-xl p-6 text-center">
            <p className="text-sm text-gray-600 mb-2">บันทึกน้ำหนัก</p>
            <p className="text-3xl font-bold text-emerald-600">{weights.length}</p>
            <p className="text-xs text-gray-500">ครั้ง</p>
          </div>
          <div className="bg-blue-100 rounded-xl p-6 text-center">
            <p className="text-sm text-gray-600 mb-2">ลดแล้ว</p>
            <p className="text-3xl font-bold text-blue-600">{weights.length > 0 ? (user.currentWeight - weights[weights.length - 1].weight).toFixed(1) : 0}</p>
            <p className="text-xs text-gray-500">กก.</p>
          </div>
          <div className="bg-orange-100 rounded-xl p-6 text-center">
            <p className="text-sm text-gray-600 mb-2">เหลืออีก</p>
            <p className="text-3xl font-bold text-orange-600">{weights.length > 0 ? (weights[weights.length - 1].weight - user.targetWeight).toFixed(1) : user.currentWeight - user.targetWeight}</p>
            <p className="text-xs text-gray-500">กก.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Chat Tab
function ChatTab({ user, setUser, users, setUsers }) {
  const [messages, setMessages] = useState(user.chatHistory || []);
  const [input, setInput] = useState('');

  const sendMessage = () => {
    if (!input.trim()) return;

    const userMsg = { role: 'user', content: input, timestamp: new Date().toLocaleTimeString('th-TH') };
    setMessages([...messages, userMsg]);

    setTimeout(() => {
      const responses = [
        'ดีจริง! ให้เก็บมันต่อไป 💪',
        'ยอดเยี่ยม! ลดน้ำหนักได้ดีมากเลย!',
        'อย่าลืมดื่มน้ำให้เพียงพอนะ 💧',
        'ทำอาหารสุขภาพต่อไป ถ้าอย่างนี้ 3 เดือนถึง 1 ปีได้ 🎯'
      ];
      const aiMsg = { role: 'ai', content: responses[Math.floor(Math.random() * responses.length)], timestamp: new Date().toLocaleTimeString('th-TH') };
      setMessages(prev => [...prev, aiMsg]);
    }, 1000);

    setInput('');
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8 flex flex-col h-[600px]">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">💬 แชท AI Trainer</h1>

      <div className="flex-1 overflow-y-auto mb-6 space-y-4 p-4 bg-gray-50 rounded-lg">
        {messages.length === 0 && (
          <p className="text-center text-gray-500 mt-12">ยังไม่มีข้อความ ลองพูดถึงวัตถุประสงค์สุขภาพของคุณ!</p>
        )}
        {messages.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs p-3 rounded-lg ${msg.role === 'user' ? 'bg-emerald-500 text-white' : 'bg-gray-300 text-gray-900'}`}>
              <p>{msg.content}</p>
              <p className="text-xs mt-1 opacity-70">{msg.timestamp}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
          placeholder="พิมพ์ข้อความของคุณ..."
          className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:border-emerald-500 focus:outline-none"
        />
        <button
          onClick={sendMessage}
          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold p-3 rounded-lg transition"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
}

// Games Tab
function GamesTab({ user, setUser, users, setUsers }) {
  const [gameMode, setGameMode] = useState(null);

  if (gameMode === 'cooking') {
    return <CookingGame onBack={() => setGameMode(null)} user={user} setUser={setUser} users={users} setUsers={setUsers} />;
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">🎮 เกมส์สุขภาพ</h2>
        
        <div className="grid md:grid-cols-2 gap-4">
          <div
            onClick={() => setGameMode('cooking')}
            className="p-6 bg-gradient-to-br from-orange-50 to-red-50 rounded-xl cursor-pointer hover:shadow-lg transition border-2 border-orange-200"
          >
            <p className="text-5xl text-center mb-4">👨‍🍳</p>
            <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">ทำอาหารสุขภาพ</h3>
            <p className="text-gray-600 text-center">เลือกวัตถุดิบที่ถูกต้องและสำเร็จการทำอาหาร</p>
          </div>

          <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border-2 border-blue-200">
            <p className="text-5xl text-center mb-4">🚴</p>
            <h3 className="text-xl font-bold text-gray-900 mb-2 text-center">ฝึกออกกำลัง</h3>
            <p className="text-gray-600 text-center">อยู่ในการพัฒนา...</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Cooking Game
function CookingGame({ onBack, user, setUser, users, setUsers }) {
  const [recipe, setRecipe] = useState(0);
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [score, setScore] = useState(0);

  const cookingRecipes = [
    {
      name: 'ไข่ต้ม',
      cal: 70,
      ingredients: ['ไข่', 'เกลือ', 'น้ำ'],
      points: 10
    },
    {
      name: 'ไก่ย่าง',
      cal: 165,
      ingredients: ['ไก่', 'เกลือ', 'พริกไทย', 'น้ำมัน'],
      points: 15
    },
    {
      name: 'สลัดผัก',
      cal: 80,
      ingredients: ['ผัก', 'มะเขือเทศ', 'น้ำมัน', 'เกลือ'],
      points: 12
    },
    {
      name: 'ปลาทอด',
      cal: 180,
      ingredients: ['ปลา', 'แป้ง', 'น้ำมัน', 'เกลือ'],
      points: 20
    }
  ];

  const currentRecipe = cookingRecipes[recipe];
  const allIngredients = ['ข้าว', 'ไข่', 'ผัก', 'ซอสปลา', 'มะเขือเทศ', 'น้ำมัน', 'เกลือ', 'ไก่', 'น้ำสต็อก', 'ปลา', 'น้ำมันมะกอก', 'เลม่อน', 'สมุนไพร', 'พริกไทย', 'แป้ง', 'พริกน้ำปลา', 'หมู'];

  const cookDish = () => {
    const correct = currentRecipe.ingredients.every(ing => selectedIngredients.includes(ing)) &&
                    selectedIngredients.every(ing => currentRecipe.ingredients.includes(ing));
    
    if (correct) {
      alert(`✅ ทำ${currentRecipe.name}สำเร็จ! +${currentRecipe.points} คะแนน`);
      setScore(score + currentRecipe.points);
      setSelectedIngredients([]);
      if (recipe < 3) {
        setRecipe(recipe + 1);
      } else {
        alert(`เสร็จสิ้น! คะแนนรวม ${score + currentRecipe.points} คะแนน`);
        onBack();
      }
    } else {
      alert('❌ วัตถุดิ่บไม่ถูกต้อง');
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <button onClick={onBack} className="mb-4 px-4 py-2 bg-gray-300 rounded-lg font-bold">← ย้อนกลับ</button>
      
      <h2 className="text-2xl font-bold text-gray-900 mb-4">👨‍🍳 ทำอาหารสุขภาพ</h2>
      <p className="text-lg text-gray-600 mb-6">คะแนน: {score}</p>

      <div className="bg-emerald-100 rounded-xl p-6 mb-6">
        <p className="text-2xl font-bold mb-2">{currentRecipe.name}</p>
        <p className="text-gray-700">{currentRecipe.cal} kcal</p>
        <p className="text-sm text-gray-600 mt-2">วัตถุดิ่งที่ต้องการ: {currentRecipe.ingredients.join(', ')}</p>
      </div>

      <div className="mb-6">
        <p className="font-bold text-gray-900 mb-3">เลือกวัตถุดิ่ง:</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {allIngredients.map((ing, i) => (
            <button
              key={i}
              onClick={() => {
                if (selectedIngredients.includes(ing)) {
                  setSelectedIngredients(selectedIngredients.filter(s => s !== ing));
                } else {
                  setSelectedIngredients([...selectedIngredients, ing]);
                }
              }}
              className={`p-2 rounded-lg font-bold transition ${
                selectedIngredients.includes(ing)
                  ? 'bg-emerald-600 text-white'
                  : 'bg-gray-200 text-gray-900 hover:bg-gray-300'
              }`}
            >
              {ing}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={cookDish}
          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl transition"
        >
          🍳 ทำอาหาร
        </button>
        <button
          onClick={() => setSelectedIngredients([])}
          className="px-4 py-4 bg-gray-300 hover:bg-gray-400 text-gray-900 font-bold rounded-xl transition"
        >
          🔄 ล้าง
        </button>
      </div>
    </div>
  );
}

// ZSwift Tab
function ZSwiftTab({ user, setUser, users, setUsers }) {
  const [connected, setConnected] = useState(user.zswiftConnected || false);
  const [showConnect, setShowConnect] = useState(false);

  const connectZSwift = () => {
    const token = 'zswift_' + Math.random().toString(36).substr(2, 9);
    setConnected(true);
    setUser({...user, zswiftConnected: true, zswiftToken: token});
    setUsers(users.map(u => u.id === user.id ? {...user, zswiftConnected: true, zswiftToken: token} : u));
    setShowConnect(false);
    alert('✅ เชื่อมต่อ ZSwift สำเร็จ!');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">⚡ ZSwift Integration</h2>

        {!connected ? (
          <div className="text-center py-12">
            <p className="text-6xl mb-4">⚡</p>
            <p className="text-gray-600 text-lg mb-6">ยังไม่ได้เชื่อมต่อ ZSwift</p>
            <button
              onClick={() => setShowConnect(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl transition"
            >
              🔗 เชื่อมต่อกับ ZSwift
            </button>

            {showConnect && (
              <div className="mt-8 p-6 bg-blue-50 rounded-xl border-2 border-blue-300">
                <p className="text-gray-700 mb-4">กรุณาล็อกอินเข้า ZSwift Fitness App</p>
                <div className="space-y-3 mb-6">
                  <input type="email" placeholder="อีเมล ZSwift" className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none" />
                  <input type="password" placeholder="รหัสผ่าน ZSwift" className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none" />
                </div>
                <button
                  onClick={connectZSwift}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition mb-2"
                >
                  ยืนยันการเชื่อมต่อ
                </button>
                <button
                  onClick={() => setShowConnect(false)}
                  className="w-full bg-gray-300 text-gray-900 font-bold py-3 rounded-lg hover:bg-gray-400 transition"
                >
                  ยกเลิก
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-blue-100 to-cyan-100 rounded-xl p-6 border-2 border-blue-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-blue-600">✅ เชื่อมต่อแล้ว</h3>
                <p className="text-3xl">⚡</p>
              </div>
              <p className="text-gray-700">Token: {user.zswiftToken?.substr(0, 20)}...</p>
            </div>

            <div className="bg-white border-2 border-blue-300 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">📊 ข้อมูลที่ซิงค์</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 p-3 bg-emerald-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <span className="text-gray-700">น้ำหนักรายวัน</span>
                </li>
                <li className="flex items-center gap-3 p-3 bg-emerald-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <span className="text-gray-700">แคลอรี่ที่บอก</span>
                </li>
                <li className="flex items-center gap-3 p-3 bg-emerald-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <span className="text-gray-700">ข้อมูลการออกกำลัง</span>
                </li>
                <li className="flex items-center gap-3 p-3 bg-emerald-50 rounded-lg">
                  <span className="text-2xl">✅</span>
                  <span className="text-gray-700">คะแนนเกมส์</span>
                </li>
              </ul>
            </div>

            <div className="bg-orange-50 rounded-xl p-6 border-2 border-orange-300">
              <p className="font-bold text-gray-900 mb-2">⚙️ ข้อมูล ZSwift ล่าสุด:</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>📅 ซิงค์ล่าสุด: {new Date().toLocaleString('th-TH')}</li>
                <li>🔄 สถานะ: กำลังซิงค์...</li>
                <li>⚡ บัตเตอรี่: 85%</li>
              </ul>
            </div>

            <button
              onClick={() => {
                setConnected(false);
                setUser({...user, zswiftConnected: false, zswiftToken: null});
                setUsers(users.map(u => u.id === user.id ? {...user, zswiftConnected: false, zswiftToken: null} : u));
              }}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition"
            >
              🔌 ยกเลิกการเชื่อมต่อ
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Settings Tab
function SettingsTab({ user, setUser, users, setUsers }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">⚙️ ตั้งค่า</h1>
      <div className="space-y-6">
        <div className="p-6 bg-gray-50 rounded-xl">
          <h2 className="text-xl font-bold text-gray-900 mb-4">👤 ข้อมูลโปรไฟล์</h2>
          <div className="space-y-3">
            <p className="text-gray-700"><span className="font-bold">ชื่อ:</span> {user.name}</p>
            <p className="text-gray-700"><span className="font-bold">อีเมล:</span> {user.email}</p>
            <p className="text-gray-700"><span className="font-bold">อายุ:</span> {user.age} ปี</p>
            <p className="text-gray-700"><span className="font-bold">เพศ:</span> {user.gender === 'male' ? '👨 ชาย' : '👩 หญิง'}</p>
          </div>
        </div>

        <div className="p-6 bg-emerald-50 border-l-4 border-emerald-600 rounded-xl">
          <h2 className="text-xl font-bold text-gray-900 mb-4">🎯 เป้าหมาย</h2>
          <div className="space-y-3">
            <p className="text-gray-700"><span className="font-bold">เป้าหมายน้ำหนัก:</span> {user.targetWeight} กก.</p>
            <p className="text-gray-700"><span className="font-bold">ระดับกิจกรรม:</span> {user.activityLevel}</p>
            <p className="text-gray-700"><span className="font-bold">เวลาเป้าหมาย:</span> 3-12 เดือน</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Zwift Exercise Tab
function ZwiftExerciseTab({ user, setUser, users, setUsers }) {
  const [connected, setConnected] = useState(user.zwiftConnected || false);
  const [showConnect, setShowConnect] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const connectZwift = () => {
    if (!formData.email || !formData.password) {
      alert('กรุณากรอกอีเมลและรหัสผ่าน');
      return;
    }

    const token = 'zwift_' + Math.random().toString(36).substr(2, 9);
    const newUser = {
      ...user,
      zwiftConnected: true,
      zwiftToken: token,
      zwiftStats: {
        distance: Math.floor(Math.random() * 100),
        calories: Math.floor(Math.random() * 500),
        time: Math.floor(Math.random() * 120)
      }
    };

    setConnected(true);
    setUser(newUser);
    setUsers(users.map(u => u.id === user.id ? newUser : u));
    setShowConnect(false);
    setFormData({ email: '', password: '' });
    alert('✅ เชื่อมต่อ Zwift สำเร็จ!');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center gap-4 mb-6">
          <p className="text-5xl">🚴</p>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Zwift: Indoor Cycling</h2>
            <p className="text-gray-600">เชื่อมต่อการฝึกปั่นจักรยานของคุณ</p>
          </div>
        </div>

        {!connected ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg mb-6">ยังไม่ได้เชื่อมต่อ Zwift</p>
            <button
              onClick={() => setShowConnect(true)}
              className="bg-orange-600 hover:bg-orange-700 text-white font-bold py-4 px-8 rounded-xl transition inline-block"
            >
              🔗 เชื่อมต่อกับ Zwift
            </button>

            {showConnect && (
              <div className="mt-8 p-6 bg-orange-50 rounded-xl border-2 border-orange-300 max-w-md mx-auto">
                <p className="text-gray-700 mb-4 font-bold">🚴 ล็อกอินเข้า Zwift Account</p>
                <div className="space-y-3 mb-6">
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="อีเมล Zwift"
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                  />
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    placeholder="รหัสผ่าน Zwift"
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <button
                  onClick={connectZwift}
                  className="w-full bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-lg transition mb-2"
                >
                  ยืนยันการเชื่อมต่อ
                </button>
                <button
                  onClick={() => setShowConnect(false)}
                  className="w-full bg-gray-300 text-gray-900 font-bold py-3 rounded-lg hover:bg-gray-400 transition"
                >
                  ยกเลิก
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-orange-100 to-amber-100 rounded-xl p-6 border-2 border-orange-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-orange-600">✅ เชื่อมต่อแล้ว</h3>
                <p className="text-3xl">🚴</p>
              </div>
              <p className="text-gray-700">Token: {user.zwiftToken?.substr(0, 20)}...</p>
            </div>

            <div className="bg-white border-2 border-orange-300 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">📊 สถิติการฝึกของคุณ</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-orange-50 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-orange-600">{user.zwiftStats?.distance || 0}</p>
                  <p className="text-sm text-gray-600">กิโลเมตร</p>
                </div>
                <div className="bg-red-50 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-red-600">{user.zwiftStats?.calories || 0}</p>
                  <p className="text-sm text-gray-600">แคลอรี่</p>
                </div>
                <div className="bg-yellow-50 rounded-lg p-4 text-center">
                  <p className="text-2xl font-bold text-yellow-600">{user.zwiftStats?.time || 0}</p>
                  <p className="text-sm text-gray-600">นาที</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-6 border-2 border-blue-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4">🎮 เปิดเล่น Zwift</h3>
              <p className="text-gray-700 mb-4">เปิดแอป Zwift บนอุปกรณ์ของคุณและเริ่มปั่นจักรยาน!</p>
              <button
                onClick={() => alert('🚴 เปิดแอป Zwift บนอุปกรณ์ของคุณ')}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition"
              >
                🚀 เปิดแอป Zwift
              </button>
            </div>

            <button
              onClick={() => {
                setConnected(false);
                const newUser = {...user, zwiftConnected: false, zwiftToken: null, zwiftStats: { distance: 0, calories: 0, time: 0 }};
                setUser(newUser);
                setUsers(users.map(u => u.id === user.id ? newUser : u));
              }}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition"
            >
              🔌 ยกเลิกการเชื่อมต่อ
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Activity Ring Tab
function ActivityRingTab({ user, setUser, users, setUsers }) {
  const [connected, setConnected] = useState(user.activityRingConnected || false);
  const [showConnect, setShowConnect] = useState(false);
  const [formData, setFormData] = useState({ email: '', password: '' });

  const connectActivityRing = () => {
    if (!formData.email || !formData.password) {
      alert('กรุณากรอกอีเมลและรหัสผ่าน');
      return;
    }

    const token = 'activity_' + Math.random().toString(36).substr(2, 9);
    const newUser = {
      ...user,
      activityRingConnected: true,
      activityRingToken: token,
      activityRingStats: {
        moves: Math.floor(Math.random() * 600) + 300,
        exercise: Math.floor(Math.random() * 60) + 20,
        stand: Math.floor(Math.random() * 12) + 4
      }
    };

    setConnected(true);
    setUser(newUser);
    setUsers(users.map(u => u.id === user.id ? newUser : u));
    setShowConnect(false);
    setFormData({ email: '', password: '' });
    alert('✅ เชื่อมต่อ Activity Ring สำเร็จ!');
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl shadow-lg p-8">
        <div className="flex items-center gap-4 mb-6">
          <p className="text-5xl">🎯</p>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">Activity Ring</h2>
            <p className="text-gray-600">ติดตามกิจกรรมประจำวันของคุณ</p>
          </div>
        </div>

        {!connected ? (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg mb-6">ยังไม่ได้เชื่อมต่อ Activity Ring</p>
            <button
              onClick={() => setShowConnect(true)}
              className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-xl transition inline-block"
            >
              🔗 เชื่อมต่อกับ Activity Ring
            </button>

            {showConnect && (
              <div className="mt-8 p-6 bg-red-50 rounded-xl border-2 border-red-300 max-w-md mx-auto">
                <p className="text-gray-700 mb-4 font-bold">🎯 ล็อกอินเข้า Health Account</p>
                <div className="space-y-3 mb-6">
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    placeholder="อีเมล"
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none"
                  />
                  <input
                    type="password"
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    placeholder="รหัสผ่าน"
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-500 focus:outline-none"
                  />
                </div>
                <button
                  onClick={connectActivityRing}
                  className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition mb-2"
                >
                  ยืนยันการเชื่อมต่อ
                </button>
                <button
                  onClick={() => setShowConnect(false)}
                  className="w-full bg-gray-300 text-gray-900 font-bold py-3 rounded-lg hover:bg-gray-400 transition"
                >
                  ยกเลิก
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-red-100 to-pink-100 rounded-xl p-6 border-2 border-red-300">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-red-600">✅ เชื่อมต่อแล้ว</h3>
                <p className="text-3xl">🎯</p>
              </div>
              <p className="text-gray-700">Token: {user.activityRingToken?.substr(0, 20)}...</p>
            </div>

            <div className="bg-white border-2 border-red-300 rounded-xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">🏆 Activity Ring ของคุณ</h3>
              <div className="space-y-4">
                {/* Move Ring */}
                <div className="p-4 bg-red-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-bold text-gray-900">🔥 Move (Calories)</p>
                    <p className="text-2xl font-bold text-red-600">{user.activityRingStats?.moves || 0}</p>
                  </div>
                  <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-red-500 h-full transition-all duration-300"
                      style={{ width: `${Math.min(((user.activityRingStats?.moves || 0) / 600) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">เป้าหมาย: 600 แคลอรี่</p>
                </div>

                {/* Exercise Ring */}
                <div className="p-4 bg-green-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-bold text-gray-900">💪 Exercise</p>
                    <p className="text-2xl font-bold text-green-600">{user.activityRingStats?.exercise || 0}</p>
                  </div>
                  <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-green-500 h-full transition-all duration-300"
                      style={{ width: `${Math.min(((user.activityRingStats?.exercise || 0) / 60) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">เป้าหมาย: 60 นาที</p>
                </div>

                {/* Stand Ring */}
                <div className="p-4 bg-blue-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <p className="font-bold text-gray-900">🧍 Stand</p>
                    <p className="text-2xl font-bold text-blue-600">{user.activityRingStats?.stand || 0}</p>
                  </div>
                  <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-blue-500 h-full transition-all duration-300"
                      style={{ width: `${Math.min(((user.activityRingStats?.stand || 0) / 12) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-600 mt-1">เป้าหมาย: 12 ชั่วโมง</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-50 to-indigo-50 rounded-xl p-6 border-2 border-purple-300">
              <h3 className="text-xl font-bold text-gray-900 mb-4">💡 เคล็ดลับเพิ่มกิจกรรม</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>✅ เดินเล่น 30 นาทีต่อวัน</li>
                <li>✅ ขึ้นบันได แทนลิฟต์</li>
                <li>✅ ออกกำลังกายเช้าหรือเย็น</li>
                <li>✅ ยืดตัวทุก ๆ ชั่วโมง</li>
              </ul>
            </div>

            <button
              onClick={() => {
                setConnected(false);
                const newUser = {...user, activityRingConnected: false, activityRingToken: null, activityRingStats: { moves: 0, exercise: 0, stand: 0 }};
                setUser(newUser);
                setUsers(users.map(u => u.id === user.id ? newUser : u));
              }}
              className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 rounded-xl transition"
            >
              🔌 ยกเลิกการเชื่อมต่อ
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
