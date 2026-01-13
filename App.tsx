
import React, { useState, useEffect, useMemo } from 'react';
import { 
  LayoutDashboard, Target, Trophy, User, Zap, 
  CheckCircle2, AlertCircle, TrendingUp, Smartphone, Globe, 
  PlusCircle, MessageSquare, ChevronRight, ShieldCheck, Rocket, 
  Flame, Menu, X, History, Lightbulb, BookOpen, Lock, Search, 
  Send, PenTool, Star, Bell, Filter, Users, Eye, BarChart3, Settings,
  LogOut as LogOutIcon, Copy, ExternalLink, Scissors, Play, Sparkles, Loader2, ArrowRight, Clock,
  Calendar, CheckSquare, BrainCircuit, Heart, Moon, Sun, Info, HelpCircle, Pen
} from 'lucide-react';
import { AppView, UserProfile, Task, ResultEntry, SalesScript, QuickIdea, NetworkNotification, LibraryItem, CoursePlan } from './types';
import { getTaskSuggestions, generateCoursePlan } from './services/geminiService';

// --- DATA: Arsenal (Library) Inicial ---
const INITIAL_LIBRARY: LibraryItem[] = [
  // Cursos Profissionais
  { id: 'c_1', title: 'Manicure e Pedicure Completo', desc: 'Curso técnico completo para iniciantes.', url: 'https://portalcurso.com.br/curso-de-manicure/', category: 'Cursos Profissionais', type: 'CURSO' },
  { id: 'c_2', title: 'Profissional Dondocca’s', desc: 'Aperfeiçoamento e técnicas avançadas de manicure.', url: 'https://www.dondoccas.com.br/', category: 'Cursos Profissionais', type: 'CURSO' },
  { id: 'c_3', title: 'Imagem e Beleza', desc: 'Curso focado em estética e imagem pessoal.', url: 'https://br.learncafe.com/cursos/manicure-imagem-e-beleza', category: 'Cursos Profissionais', type: 'CURSO' },
  { id: 'c_4', title: 'Manicure Internacional (Alison)', desc: 'Certificação internacional em tratamentos.', url: 'https://alison.com/course/manicure-treatment-and-nail-polish-application', category: 'Cursos Profissionais', type: 'CURSO' },
  
  // Marketing & Negócios
  { id: 'm_1', title: 'Marketing Digital Completo', desc: 'Tudo sobre vendas online e tráfego.', url: 'https://www.udemy.com/course/marketing-digital-completo/', category: 'Marketing & Negócios', type: 'CURSO' },
  { id: 'm_2', title: 'Google Grow (Gratuito)', desc: 'Marketing para iniciantes oficial do Google.', url: 'https://www.google.com/landing/marketingplatform/grow/', category: 'Marketing & Negócios', type: 'LINK' },
  { id: 'm_3', title: 'Afiliados do Zero', desc: 'Como começar a vender produtos de terceiros.', url: 'https://www.udemy.com/course/afiliados-do-zero/', category: 'Marketing & Negócios', type: 'CURSO' },
  { id: 'm_4', title: 'Dropshipping Shopify', desc: 'Crie sua loja sem estoque do zero.', url: 'https://www.udemy.com/course/dropshipping-shopify/', category: 'Marketing & Negócios', type: 'CURSO' },

  // Edição de Vídeo
  { id: 'e_1', title: 'CapCut Profissional', desc: 'Pack de aulas e recursos para CapCut.', url: 'https://drive.google.com/drive/folders/1c9tezGaSmc4NxUUsZlD--m62Tz0aGyo3', category: 'Edição de Vídeo', type: 'PACK' },
  { id: 'e_2', title: 'Aula de Edição Completa', desc: 'Masterclass de edição para criativos.', url: 'https://drive.google.com/drive/folders/1-vONPJ8G62qCMfSXE_ZIjTiQfpK9i5D8', category: 'Edição de Vídeo', type: 'CURSO' },

  // Templates e Capas
  { id: 't_1', title: 'Capas Destaque White', desc: 'Pack de capas minimalistas para Instagram.', url: 'https://drive.google.com/drive/folders/1-t_Hl8DTpa_zJYYjZh95SpTXpckAgrxl', category: 'Templates & Capas', type: 'PACK' },
  { id: 't_2', title: '100 Capas Canva', desc: 'Templates editáveis direto no Canva.', url: 'https://www.canva.com/design/DAF90W36DFc/ZS2FDAw_4XAHzfC1gMlcuA/view', category: 'Templates & Capas', type: 'PACK' },
  { id: 't_3', title: '100 Capas (Drive)', desc: 'Arquivo bruto de capas para destaques.', url: 'https://drive.google.com/drive/folders/10lgWVaWF1zRXd7ZMxP5hjZateYHrCW7_', category: 'Templates & Capas', type: 'PACK' },

  // Recursos Visuais
  { id: 'v_1', title: '500 Vídeos Lifestyle', desc: 'Vídeos de luxo para Reels e Stories.', url: 'https://drive.google.com/drive/folders/1BAWWZjADaj7LsIf50EooIjpyjryFTw-i', category: 'Recursos Visuais', type: 'PACK' },
  { id: 'v_2', title: 'Pack +1000 Vídeos', desc: 'Material bruto para edições virais.', url: 'https://drive.google.com/drive/folders/11HxCRAAyNUmH7tb9EuQllBu3DW-HrLo9', category: 'Recursos Visuais', type: 'PACK' },
  { id: 'v_3', title: 'Backgrounds Estéticos', desc: 'Fundos para vídeos e apresentações.', url: 'https://drive.google.com/drive/folders/1I_b3uSVYi1YKjhmpi8KbML78VtTSL3-R', category: 'Recursos Visuais', type: 'PACK' },

  // Sons e Efeitos
  { id: 's_1', title: 'Efeitos Sonoros Kades 1', desc: 'Sons de transição e ambientação.', url: 'https://drive.google.com/drive/folders/1GEUfmlVv62njBwrK3x_gp9g84Ankhm9N', category: 'Sons e Efeitos', type: 'PACK' },
  { id: 's_2', title: 'Efeitos Sonoros Kades 2', desc: 'Pack premium de áudios curtos.', url: 'https://drive.google.com/drive/folders/1gZ-lAhBc8f8Yo7wuZ6q5I0u-olFpUljB', category: 'Sons e Efeitos', type: 'PACK' },
  { id: 's_3', title: 'Sons e Transições', desc: 'Efeitos para dinamismo em vídeos.', url: 'https://drive.google.com/u/0/mobile/folders/1Xc6jXASprro54-n5O-2gnLeglQH0ds', category: 'Sons e Efeitos', type: 'PACK' },

  // Inteligência Artificial
  { id: 'ia_1', title: 'ChatGPT Estratégico', desc: 'Como usar IA para criar negócios.', url: 'https://www.udemy.com/course/curso-chatgpt/', category: 'Inteligência Artificial', type: 'CURSO' },
  { id: 'ia_2', title: 'IA para Todos (Coursera)', desc: 'Conceitos fundamentais de IA.', url: 'https://www.coursera.org/learn/ai-for-everyone', category: 'Inteligência Artificial', type: 'CURSO' },

  // Bônus Exclusivos
  { id: 'b_1', title: 'Instagram @keninbusiness', desc: 'Referência de conteúdo elite.', url: 'https://www.instagram.com/keninbusiness', category: 'Bônus Exclusivos', type: 'LINK' },
  { id: 'b_2', title: 'Sombras para Stories', desc: 'Recurso visual para aumentar CTR.', url: 'https://drive.google.com/file/d/1L9cbXZQYzKweEQQYLr5jx_4cJiTuUb4R', category: 'Bônus Exclusivos', type: 'PACK' },
  { id: 'b_3', title: 'Estratégias de Vendas', desc: 'Documentos táticos da network.', url: 'https://drive.google.com/drive/folders/17-sYJYLR-ayqpdNbBXzwuXMoaU48qMdy', category: 'Bônus Exclusivos', type: 'LINK' },
  { id: 'b_4', title: '+1799 Produtos Ocultos', desc: 'Lista de minerados para revenda.', url: 'https://drive.google.com/drive/folders/1XuFlBURXH9cgMHsqvVG3r5NgqXcILyF0', category: 'Bônus Exclusivos', type: 'PACK' },
];

const INITIAL_PROFILE: UserProfile = {
  name: '', monthlyGoal: '', dailyTime: '', skills: [],
  level: 'BEGINNER', isProfileComplete: false, points: 0,
  currentStep: 0, consecutiveDays: 1, joinDate: new Date().toISOString(),
  favorites: [], activityHistory: [], status: 'ACTIVE'
};

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [activeView, setActiveView] = useState<AppView>(AppView.DASHBOARD);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [results, setResults] = useState<ResultEntry[]>([]);
  const [scripts, setScripts] = useState<SalesScript[]>([]);
  const [ideas, setIdeas] = useState<QuickIdea[]>([]);
  const [library, setLibrary] = useState<LibraryItem[]>(INITIAL_LIBRARY);
  const [notifications, setNotifications] = useState<NetworkNotification[]>([]);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [searchTerm, setSearchTerm] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [adminAuth, setAdminAuth] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = (key: string, def: any) => {
      const saved = localStorage.getItem(key);
      return saved ? JSON.parse(saved) : def;
    };
    setProfile(load('k_v13_profile', INITIAL_PROFILE));
    setTasks(load('k_v13_tasks', []));
    setResults(load('k_v13_results', []));
    setScripts(load('k_v13_scripts', []));
    setIdeas(load('k_v13_ideas', []));
    setLibrary(load('k_v13_library', INITIAL_LIBRARY));
    setNotifications(load('k_v13_notifs', [{ id: '1', title: 'Protocolo Kades Ativo!', message: 'O Arsenal foi atualizado com mais de 30 novos recursos de lucro.', timestamp: new Date().toISOString(), isNew: true }]));
    
    const savedTheme = localStorage.getItem('k_v13_theme') as 'dark' | 'light';
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle('light', savedTheme === 'light');
    }

    setTimeout(() => setShowIntro(false), 3800);
  }, []);

  const save = (key: string, data: any) => localStorage.setItem(key, JSON.stringify(data));

  const logActivity = (action: string) => {
    const newHistory = [{ action, timestamp: new Date().toISOString() }, ...profile.activityHistory].slice(0, 20);
    const updated = { ...profile, activityHistory: newHistory };
    setProfile(updated);
    save('k_v13_profile', updated);
  };

  const toggleFavorite = (id: string) => {
    const favorites = profile.favorites.includes(id) 
      ? profile.favorites.filter(f => f !== id) 
      : [...profile.favorites, id];
    const updated = { ...profile, favorites };
    setProfile(updated);
    save('k_v13_profile', updated);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    document.documentElement.classList.toggle('light', newTheme === 'light');
    localStorage.setItem('k_v13_theme', newTheme);
  };

  const handleGenMissions = async () => {
    setLoading(true);
    try {
      const newTasksRaw = await getTaskSuggestions(profile);
      const formatted: Task[] = newTasksRaw.map((t: any) => ({
        ...t, id: Math.random().toString(36).substr(2, 9), completed: false, dateAdded: new Date().toISOString()
      }));
      const allTasks = [...formatted, ...tasks];
      setTasks(allTasks);
      save('k_v13_tasks', allTasks);
      logActivity('Requisitou missões da IA');
      setActiveView(AppView.EXECUTION);
    } catch (e) { console.error(e); } finally { setLoading(false); }
  };

  const filteredLibrary = useMemo(() => {
    return library.filter(item => 
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
      item.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [library, searchTerm]);

  if (showIntro) return <IntroAnimation />;
  if (!profile.isProfileComplete) return <Onboarding onComplete={(p) => { 
    const final = { ...p, isProfileComplete: true };
    setProfile(final);
    save('k_v13_profile', final);
    setActiveView(AppView.START_HERE);
  }} />;

  return (
    <div className="min-h-screen bg-[var(--bg-color)] text-[var(--text-color)] flex flex-col font-sans transition-all">
      {/* Header */}
      <header className="h-20 border-b border-[var(--border-color)] bg-[var(--bg-color)]/95 backdrop-blur-3xl sticky top-0 z-50 flex items-center shadow-md">
        <div className="max-w-7xl mx-auto w-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveView(AppView.DASHBOARD)}>
            <div className="bg-red-600 rounded-2xl w-10 h-10 flex items-center justify-center shadow-lg transform rotate-3"><Zap size={20} fill="white" /></div>
            <span className="font-black italic text-xl uppercase tracking-tighter">KADES</span>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            <DesktopNavBtn label="Home" active={activeView === AppView.DASHBOARD} onClick={() => setActiveView(AppView.DASHBOARD)} />
            <DesktopNavBtn label="Guia" active={activeView === AppView.START_HERE} onClick={() => setActiveView(AppView.START_HERE)} />
            <DesktopNavBtn label="Missões" active={activeView === AppView.EXECUTION} onClick={() => setActiveView(AppView.EXECUTION)} />
            <DesktopNavBtn label="Vendas" active={activeView === AppView.SALES_HUB} onClick={() => setActiveView(AppView.SALES_HUB)} />
            <DesktopNavBtn label="Arsenal" active={activeView === AppView.LIBRARY} onClick={() => setActiveView(AppView.LIBRARY)} />
          </div>

          <div className="flex items-center gap-4">
             <button onClick={toggleTheme} className="p-2.5 bg-zinc-900/50 rounded-xl text-zinc-400 hover:text-red-500 transition-all">
               {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
             </button>
             <button onClick={() => setIsSidebarOpen(true)} className="p-2.5 bg-zinc-900/50 rounded-xl text-zinc-400 hover:text-white lg:hidden"><Menu size={22} /></button>
             <div className="hidden sm:flex items-center gap-2 bg-zinc-900/50 px-4 py-2 rounded-2xl border border-[var(--border-color)] cursor-pointer" onClick={() => setActiveView(AppView.PROFILE)}>
                <Star size={14} className="text-yellow-500" fill="currentColor" />
                <span className="text-sm font-black">{profile.points}</span>
             </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-10 animate-in fade-in duration-500 pb-32 lg:pb-12">
        {activeView === AppView.DASHBOARD && <Dashboard profile={profile} tasks={tasks} notifications={notifications} onGenMissions={handleGenMissions} loading={loading} setView={setActiveView} />}
        {activeView === AppView.START_HERE && <StartHere setView={setActiveView} />}
        {activeView === AppView.COURSE_CREATOR && <CourseCreator profile={profile} logActivity={logActivity} />}
        {activeView === AppView.EXECUTION && <Execution tasks={tasks} toggleTask={(id: string) => {
          const newTasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
          setTasks(newTasks);
          save('k_v13_tasks', newTasks);
          if (newTasks.find(t => t.id === id)?.completed) {
            const updated = { ...profile, points: profile.points + 200, status: 'IN_PROGRESS' as any };
            setProfile(updated);
            save('k_v13_profile', updated);
            logActivity(`Missão concluída: ${newTasks.find(t => t.id === id)?.title}`);
          }
        }} />}
        {activeView === AppView.SALES_HUB && <SalesHub profile={profile} toggleFav={toggleFavorite} scripts={scripts} ideas={ideas} />}
        {activeView === AppView.LIBRARY && <Library profile={profile} items={filteredLibrary} toggleFav={toggleFavorite} search={searchTerm} setSearch={setSearchTerm} setView={setActiveView} />}
        {activeView === AppView.PROFILE && <Profile profile={profile} tasks={tasks} />}
        {activeView === AppView.RESULTS && <Results profile={profile} results={results} setResults={(r: any) => { setResults(r); save('k_v13_results', r); }} />}
        {activeView === AppView.ADMIN && (
          adminAuth ? (
            <AdminPanel 
              results={results} 
              tasks={tasks} setTasks={(t: any) => { setTasks(t); save('k_v13_tasks', t); }}
              library={library} setLibrary={(l: any) => { setLibrary(l); save('k_v13_library', l); }}
              logActivity={logActivity}
              onLogout={() => setAdminAuth(false)}
            />
          ) : <AdminLogin onAuth={() => setAdminAuth(true)} />
        )}
      </main>

      {/* Footer Nav Mobile */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-[var(--bg-color)]/95 backdrop-blur-xl border-t border-[var(--border-color)] grid grid-cols-5 h-20 z-40">
        <NavBtn icon={LayoutDashboard} label="Home" active={activeView === AppView.DASHBOARD} onClick={() => setActiveView(AppView.DASHBOARD)} />
        <NavBtn icon={Target} label="Missão" active={activeView === AppView.EXECUTION} onClick={() => setActiveView(AppView.EXECUTION)} />
        <NavBtn icon={Trophy} label="Vendas" active={activeView === AppView.SALES_HUB} onClick={() => setActiveView(AppView.SALES_HUB)} />
        <NavBtn icon={BookOpen} label="Arsenal" active={activeView === AppView.LIBRARY} onClick={() => setActiveView(AppView.LIBRARY)} />
        <NavBtn icon={User} label="Perfil" active={activeView === AppView.PROFILE} onClick={() => setActiveView(AppView.PROFILE)} />
      </nav>

      {/* Sidebar Mobile */}
      {isSidebarOpen && (
        <div className="fixed inset-0 z-[60] bg-black/95 backdrop-blur-md flex flex-col p-8 animate-in fade-in">
           <button onClick={() => setIsSidebarOpen(false)} className="self-end p-4 bg-zinc-900 rounded-full"><X size={32} /></button>
           <div className="mt-12 space-y-4">
             <SidebarBtn label="Início / Home" icon={LayoutDashboard} onClick={() => { setActiveView(AppView.DASHBOARD); setIsSidebarOpen(false); }} />
             <SidebarBtn label="Vendas Hub" icon={Trophy} onClick={() => { setActiveView(AppView.SALES_HUB); setIsSidebarOpen(false); }} />
             <SidebarBtn label="Bunker de Resultados" icon={Flame} onClick={() => { setActiveView(AppView.RESULTS); setIsSidebarOpen(false); }} />
             <SidebarBtn label="Painel do Líder" icon={Lock} onClick={() => { setActiveView(AppView.ADMIN); setIsSidebarOpen(false); }} />
             <div className="h-px bg-zinc-800 my-6" />
             <SidebarBtn label="Limpar Dados" icon={LogOutIcon} onClick={() => { if(confirm('Isso resetará seu progresso. Continuar?')) { localStorage.clear(); window.location.reload(); } }} />
           </div>
        </div>
      )}
    </div>
  );
}

// --- Views & Components ---

function Dashboard({ profile, tasks, notifications, onGenMissions, loading, setView }: any) {
  const activeTask = tasks.find((t: any) => !t.completed);
  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[var(--border-color)] pb-8">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${profile.status === 'ACTIVE' ? 'bg-green-600/10 text-green-500' : 'bg-orange-600/10 text-orange-500'}`}>
              Status: {profile.status === 'ACTIVE' ? 'Ativo' : 'Em Progresso'}
            </span>
            <span className="text-zinc-500 text-[10px] font-black uppercase tracking-widest">{profile.consecutiveDays} Dias Consecutivos</span>
          </div>
          <h2 className="text-5xl font-black italic uppercase tracking-tighter">Salve, {profile.name}</h2>
          <p className="text-zinc-500 text-xs font-black uppercase tracking-[0.4em]">Foco: Batendo a meta de <span className="text-white">R$ {profile.monthlyGoal}</span></p>
        </div>
        <div className="flex gap-4">
          <MetricCard label="Pontos" value={profile.points} icon={Star} color="text-yellow-500" />
          <MetricCard label="Missões" value={tasks.filter((t: any) => t.completed).length} icon={CheckSquare} color="text-red-600" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase text-zinc-500 tracking-[0.4em] px-4">Missão do Dia</h4>
            {activeTask ? (
              <div onClick={() => setView(AppView.EXECUTION)} className="premium-card p-10 rounded-[3rem] border-2 border-red-600/30 flex items-center gap-8 cursor-pointer group">
                <div className="w-20 h-20 bg-red-600 text-white rounded-3xl flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform"><Rocket size={40} /></div>
                <div className="flex-1 space-y-1">
                  <h3 className="text-2xl font-black italic uppercase tracking-tighter">{activeTask.title}</h3>
                  <p className="text-zinc-500 text-sm leading-relaxed line-clamp-2">{activeTask.description}</p>
                </div>
                <ArrowRight className="text-red-600" />
              </div>
            ) : (
              <div className="p-20 text-center border-2 border-dashed border-zinc-800 rounded-[3rem] space-y-6">
                <p className="text-zinc-600 font-black uppercase text-xs tracking-widest">Plano executado. Hora de requisitar mais.</p>
                <button onClick={onGenMissions} disabled={loading} className="px-10 py-5 bg-white text-black rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl">
                  {loading ? 'SINCRONIZANDO...' : 'REQUISITAR MISSÃO IA'}
                </button>
              </div>
            )}
          </div>

          <div className="bg-gradient-to-br from-red-600 to-red-900 p-10 rounded-[3.5rem] text-white shadow-2xl space-y-6 relative overflow-hidden group">
              <div className="absolute -bottom-4 -right-4 opacity-10 group-hover:scale-110 transition-transform"><Pen size={120} /></div>
              <h4 className="text-sm font-black uppercase tracking-[0.5em] italic">Criador de Infoprodutos</h4>
              <p className="text-xs opacity-80 leading-relaxed">Gere estruturas de cursos e ebooks para vender hoje mesmo. Use a IA para criar sua própria fonte de renda.</p>
              <button onClick={() => setView(AppView.COURSE_CREATOR)} className="w-full py-5 bg-white text-black rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl flex items-center justify-center gap-3 hover:translate-x-1 transition-all">
                CRIAR AGORA <Pen size={14} fill="currentColor" />
              </button>
           </div>
        </div>

        <div className="space-y-8">
           <div className="premium-card p-8 rounded-[3rem] space-y-6">
              <div className="flex items-center gap-3">
                <Bell size={18} className="text-red-600" />
                <h4 className="text-xs font-black uppercase tracking-[0.3em]">Rede Kades</h4>
              </div>
              <div className="space-y-4">
                 {notifications.map((n: any) => (
                   <div key={n.id} className="p-5 bg-black/40 border border-zinc-800 rounded-2xl space-y-2 relative">
                      {n.isNew && <div className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse" />}
                      <p className="font-black text-sm italic uppercase tracking-tighter leading-none">{n.title}</p>
                      <p className="text-[11px] text-zinc-500 leading-relaxed">{n.message}</p>
                   </div>
                 ))}
              </div>
           </div>
           <button onClick={() => setView(AppView.LIBRARY)} className="w-full py-6 bg-red-600 text-white rounded-3xl font-black uppercase text-xs tracking-widest shadow-lg flex items-center justify-center gap-3">
              ABRIR ARSENAL <BookOpen size={18} />
           </button>
        </div>
      </div>
    </div>
  );
}

function CourseCreator({ profile, logActivity }: { profile: UserProfile, logActivity: (a: string) => void }) {
  const [topic, setTopic] = useState('');
  const [plan, setPlan] = useState<CoursePlan | null>(null);
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!topic) return;
    setLoading(true);
    const result = await generateCoursePlan(topic, profile);
    if (result) {
      setPlan(result);
      logActivity(`Criou estrutura de curso: ${result.title}`);
    }
    setLoading(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20 animate-in fade-in duration-500">
      <div className="space-y-4 text-center">
        <h2 className="text-6xl font-black italic uppercase tracking-tighter">Fábrica de Produtos</h2>
        <p className="text-zinc-500 text-sm font-black uppercase tracking-[0.5em]">Transforme ideias em ativos digitais lucrativos</p>
      </div>

      <div className="premium-card p-12 rounded-[4rem] border-2 border-red-600/20 space-y-10 shadow-2xl">
        <div className="space-y-4">
          <label className="text-[10px] font-black uppercase text-zinc-500 ml-6 tracking-[0.4em]">SOBRE O QUE É O SEU PRODUTO?</label>
          <input 
            placeholder="Ex: Manicure para Iniciantes, Dropshipping de Relógios..." 
            className="w-full bg-black border border-zinc-800 p-8 rounded-[2.5rem] text-xl font-black italic outline-none focus:border-red-600 transition-all shadow-inner text-center" 
            value={topic}
            onChange={e => setTopic(e.target.value)}
          />
        </div>
        <button 
          onClick={handleGenerate} 
          disabled={loading || !topic}
          className="w-full py-10 bg-white text-black font-black uppercase text-sm tracking-[0.5em] rounded-[2.5rem] hover:bg-zinc-200 shadow-2xl transition-all disabled:opacity-50 flex items-center justify-center gap-4"
        >
          {loading ? <Loader2 className="animate-spin" size={24} /> : <Sparkles size={24} />}
          {loading ? 'ANALISANDO MERCADO...' : 'GERAR ESTRUTURA COMPLETA'}
        </button>
      </div>

      {plan && (
        <div className="space-y-10 animate-in slide-in-from-top-10 duration-700">
          <div className="bg-zinc-900/50 p-12 rounded-[4rem] border border-zinc-800 space-y-10 premium-card">
            <div className="space-y-4">
              <span className="text-red-600 text-[10px] font-black uppercase tracking-[0.5em] italic">Nicho: {plan.niche}</span>
              <h3 className="text-4xl font-black italic uppercase tracking-tighter leading-none">{plan.title}</h3>
              <p className="text-zinc-500 text-lg font-medium leading-relaxed italic">"{plan.description}"</p>
            </div>

            <div className="p-8 bg-red-600/10 border border-red-600/30 rounded-[3rem] space-y-4">
              <h4 className="text-xs font-black uppercase text-red-600 tracking-[0.4em]">Gancho de Venda (CTR)</h4>
              <p className="text-xl font-black italic leading-tight text-white">{plan.salesHook}</p>
              <button onClick={() => { navigator.clipboard.writeText(plan.salesHook); alert('Copiado!'); }} className="text-[10px] font-black uppercase text-zinc-500 hover:text-white transition-all flex items-center gap-2">COPIAR GANCHO <Copy size={12} /></button>
            </div>

            <div className="space-y-8">
              <h4 className="text-xs font-black uppercase text-zinc-500 tracking-[0.4em] px-4">Currículo do Produto</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {plan.modules.map((m, i) => (
                  <div key={i} className="bg-black/40 p-8 rounded-[3rem] border border-zinc-800 space-y-4">
                    <p className="text-red-600 font-black text-xs uppercase italic">Módulo {i+1}: {m.name}</p>
                    <ul className="space-y-2">
                      {m.lessons.map((l, j) => (
                        <li key={j} className="text-xs text-zinc-500 flex items-start gap-2">
                          <div className="w-1.5 h-1.5 bg-zinc-800 rounded-full mt-1.5 shrink-0" />
                          {l}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <button 
              onClick={() => { navigator.clipboard.writeText(JSON.stringify(plan, null, 2)); alert('Estrutura salva!'); }}
              className="w-full py-6 bg-zinc-800 text-white rounded-3xl font-black uppercase text-xs tracking-widest hover:bg-zinc-700 transition-all"
            >
              SALVAR PROJETO NO DISPOSITIVO
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function StartHere({ setView }: any) {
  const steps = [
    { title: 'Defina seu Codinome', desc: 'Sua identidade na network elite.', done: true },
    { title: 'Meta de Faturamento', desc: 'O mentor IA trabalha sobre este número.', done: true },
    { title: 'Explore o Arsenal', desc: 'Mais de 30 recursos prontos para usar.', done: false },
    { title: 'Ative sua Missão', desc: 'Comece a aplicar os gatilhos hoje.', done: false },
  ];
  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-6xl font-black italic uppercase tracking-tighter">Guia Kades</h2>
        <p className="text-zinc-500 text-sm font-black uppercase tracking-[0.5em]">Protocolo de Iniciação Network</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-zinc-900/40 p-10 rounded-[4rem] border border-[var(--border-color)] space-y-8">
          <h4 className="text-xs font-black uppercase text-red-600 tracking-[0.4em]">Seu Checklist</h4>
          <div className="space-y-6">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center gap-6 group">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${s.done ? 'bg-green-600/10 border-green-600 text-green-500' : 'bg-black border-zinc-800 text-zinc-800'}`}>
                  {s.done ? <CheckCircle2 size={20} /> : <div className="w-2 h-2 bg-zinc-800 rounded-full" />}
                </div>
                <div>
                  <p className={`text-lg font-black italic uppercase tracking-tighter ${s.done ? 'text-zinc-400' : 'text-zinc-100'}`}>{s.title}</p>
                  <p className="text-xs text-zinc-600">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="premium-card p-10 rounded-[4rem] flex flex-col justify-between">
           <div className="space-y-6">
             <div className="p-4 bg-red-600/10 border border-red-600/20 rounded-3xl text-red-600 w-fit"><Info size={32} /></div>
             <h3 className="text-3xl font-black italic uppercase tracking-tighter">Mentalidade</h3>
             <p className="text-zinc-500 text-sm leading-relaxed">"Não confunda movimento com progresso. Focar nos materiais certos do arsenal é o que gera lucro real."</p>
           </div>
           <button onClick={() => setView(AppView.LIBRARY)} className="w-full py-6 bg-white text-black rounded-3xl font-black uppercase text-xs tracking-widest mt-10 shadow-xl">IR PARA ARSENAL</button>
        </div>
      </div>
    </div>
  );
}

function Execution({ tasks, toggleTask }: any) {
  const pending = tasks.filter((t: any) => !t.completed);
  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <h2 className="text-5xl font-black italic uppercase tracking-tighter">Central de Operações</h2>
      <div className="grid grid-cols-1 gap-4">
        {pending.map((t: any) => (
          <div key={t.id} onClick={() => toggleTask(t.id)} className="premium-card p-8 rounded-[3rem] flex items-center justify-between cursor-pointer group">
            <div className="flex items-center gap-6">
              <div className="w-14 h-14 bg-black rounded-2xl flex items-center justify-center text-zinc-600 group-hover:text-red-600 transition-all shadow-inner"><Target size={24} /></div>
              <div>
                <p className="text-xl font-black italic uppercase tracking-tighter leading-none">{t.title}</p>
                <p className="text-[10px] text-zinc-600 font-black uppercase mt-1">{t.type} • {t.deadlineDays} Dias</p>
              </div>
            </div>
            <div className="p-4 rounded-xl border border-zinc-800 text-zinc-800 group-hover:text-red-600 transition-all"><ChevronRight size={20} /></div>
          </div>
        ))}
        {pending.length === 0 && (
          <div className="p-20 text-center opacity-30">
            <CheckCircle2 size={80} className="mx-auto mb-4" />
            <p className="font-black uppercase text-xs tracking-widest">Sem operações pendentes.</p>
          </div>
        )}
      </div>
    </div>
  );
}

function SalesHub({ profile, toggleFav, scripts, ideas }: any) {
  return (
    <div className="max-w-7xl mx-auto space-y-16 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 border-b border-[var(--border-color)] pb-12">
        <div className="space-y-4">
           <h2 className="text-6xl font-black italic uppercase tracking-tighter leading-none">Vendas Hub</h2>
           <p className="text-zinc-500 text-sm font-black uppercase tracking-[0.5em]">Textos de alta conversão para WhatsApp e Stories</p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div className="premium-card p-10 rounded-[3.5rem] space-y-6 relative overflow-hidden">
           <h3 className="text-2xl font-black italic uppercase tracking-tighter">Scripts de Exemplo</h3>
           <p className="text-zinc-500 text-sm">Use o arsenal para acessar os scripts completos. Aqui estão apenas lembretes rápidos.</p>
           <div className="p-6 bg-black/40 rounded-2xl border border-zinc-800 space-y-4">
             <p className="text-sm italic text-zinc-400">"Oi! Vi que você tem interesse em escalar seus resultados. Tenho uma oportunidade exclusiva no grupo..."</p>
             <button onClick={() => alert('Copiado!')} className="text-[10px] font-black uppercase text-red-600 flex items-center gap-2">COPIAR <Copy size={12} /></button>
           </div>
        </div>
      </div>
    </div>
  );
}

function Library({ profile, items, toggleFav, search, setSearch, setView }: any) {
  const categories = Array.from(new Set(items.map((i: any) => i.category)));
  
  return (
    <div className="max-w-7xl mx-auto space-y-16 pb-28">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 border-b border-[var(--border-color)] pb-12">
         <h2 className="text-7xl font-black italic uppercase tracking-tighter">Arsenal</h2>
         <div className="flex flex-col md:flex-row gap-6 w-full md:w-auto items-center">
            <button onClick={() => setView(AppView.COURSE_CREATOR)} className="w-full md:w-auto px-8 py-5 bg-red-600 rounded-3xl text-white font-black uppercase text-xs tracking-widest flex items-center justify-center gap-3">
               CRIAR PRODUTO IA <Pen size={14} />
            </button>
            <div className="relative group w-full md:w-[400px]">
                <Search className="absolute left-7 top-1/2 -translate-y-1/2 text-zinc-700 group-focus-within:text-red-600 transition-colors" />
                <input 
                  placeholder="Buscar material..." 
                  className="w-full bg-zinc-900/50 border border-zinc-800 p-7 pl-16 rounded-[2.5rem] text-sm focus:border-red-600 outline-none transition-all" 
                  value={search} onChange={e => setSearch(e.target.value)}
                />
            </div>
         </div>
      </div>

      <div className="space-y-16">
        {categories.map(cat => (
          <div key={cat} className="space-y-8">
            <h3 className="text-2xl font-black uppercase italic tracking-widest text-zinc-400 flex items-center gap-4">
               <div className="w-8 h-px bg-zinc-800"></div> {cat}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {items.filter((i: any) => i.category === cat).map((item: any) => (
                <div key={item.id} className="premium-card p-10 rounded-[3.5rem] space-y-8 flex flex-col justify-between group">
                   <div className="space-y-4">
                      <div className="flex justify-between items-start">
                         <span className="bg-red-600 text-[10px] font-black px-3 py-1 rounded-lg text-white shadow-lg">{item.type}</span>
                         <button onClick={() => toggleFav(item.id)} className={`transition-all ${profile.favorites.includes(item.id) ? 'text-red-600' : 'text-zinc-800 hover:text-red-400'}`}><Heart size={20} fill={profile.favorites.includes(item.id) ? 'currentColor' : 'none'} /></button>
                      </div>
                      <h4 className="font-black text-2xl italic uppercase tracking-tighter leading-tight group-hover:text-red-500 transition-colors">{item.title}</h4>
                      <p className="text-sm text-zinc-600 font-medium line-clamp-3 leading-relaxed">{item.desc}</p>
                   </div>
                   <button onClick={() => window.open(item.url, '_blank')} className="w-full py-5 bg-black border border-zinc-800 hover:border-red-600/50 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all flex items-center justify-center gap-3">
                      ACESSAR / BAIXAR <ExternalLink size={14} />
                   </button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Added missing Profile component
function Profile({ profile, tasks }: { profile: UserProfile, tasks: Task[] }) {
  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row items-center gap-8 border-b border-[var(--border-color)] pb-12">
        <div className="w-32 h-32 bg-red-600 rounded-[2.5rem] flex items-center justify-center text-white shadow-2xl rotate-3">
          <User size={64} />
        </div>
        <div className="space-y-2 text-center md:text-left">
          <h2 className="text-5xl font-black italic uppercase tracking-tighter">{profile.name}</h2>
          <p className="text-zinc-500 text-xs font-black uppercase tracking-[0.4em]">Membro Kades desde {new Date(profile.joinDate).toLocaleDateString()}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <MetricCard label="Pontuação Total" value={profile.points} icon={Star} color="text-yellow-500" />
        <MetricCard label="Nível Atual" value={profile.level} icon={Trophy} color="text-red-600" />
      </div>

      <div className="premium-card p-10 rounded-[3.5rem] space-y-8">
        <h3 className="text-2xl font-black italic uppercase tracking-tighter flex items-center gap-4">
          <History size={24} className="text-red-600" /> Histórico de Atividade
        </h3>
        <div className="space-y-4">
          {profile.activityHistory.map((h, i) => (
            <div key={i} className="flex justify-between items-center p-4 bg-black/40 rounded-2xl border border-zinc-900">
              <span className="text-sm font-bold text-zinc-300">{h.action}</span>
              <span className="text-[10px] text-zinc-600 font-black uppercase">{new Date(h.timestamp).toLocaleString()}</span>
            </div>
          ))}
          {profile.activityHistory.length === 0 && <p className="text-zinc-600 text-sm">Nenhuma atividade registrada.</p>}
        </div>
      </div>
    </div>
  );
}

// Added missing Results component
function Results({ profile, results, setResults }: { profile: UserProfile, results: ResultEntry[], setResults: (r: ResultEntry[]) => void }) {
  const [formData, setFormData] = useState({ attempted: '', worked: '', failed: '' });

  const addResult = () => {
    if (!formData.attempted || !formData.worked) return;
    const newEntry: ResultEntry = {
      id: Date.now().toString(),
      memberName: profile.name,
      attempted: formData.attempted,
      worked: formData.worked,
      failed: formData.failed || "0",
      timestamp: new Date()
    };
    setResults([newEntry, ...results]);
    setFormData({ attempted: '', worked: '', failed: '' });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-16 animate-in fade-in duration-500">
      <div className="space-y-4 text-center md:text-left">
        <h2 className="text-6xl font-black italic uppercase tracking-tighter leading-none">Bunker de Resultados</h2>
        <p className="text-zinc-500 text-sm font-black uppercase tracking-[0.5em]">Registre suas batalhas diárias</p>
      </div>

      <div className="premium-card p-12 rounded-[4rem] border-2 border-red-600/20 space-y-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-zinc-600 ml-4">Tentativas</label>
            <input type="number" placeholder="0" className="w-full bg-black border border-zinc-800 p-6 rounded-2xl outline-none focus:border-red-600 font-black text-2xl text-center" value={formData.attempted} onChange={e => setFormData({ ...formData, attempted: e.target.value })} />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-zinc-600 ml-4">Vendas (Trabalhadas)</label>
            <input type="number" placeholder="0" className="w-full bg-black border border-zinc-800 p-6 rounded-2xl outline-none focus:border-red-600 font-black text-2xl text-center" value={formData.worked} onChange={e => setFormData({ ...formData, worked: e.target.value })} />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase text-zinc-600 ml-4">Falhas</label>
            <input type="number" placeholder="0" className="w-full bg-black border border-zinc-800 p-6 rounded-2xl outline-none focus:border-red-600 font-black text-2xl text-center" value={formData.failed} onChange={e => setFormData({ ...formData, failed: e.target.value })} />
          </div>
        </div>
        <button onClick={addResult} className="w-full py-8 bg-white text-black font-black uppercase text-sm tracking-[0.4em] rounded-[2rem] hover:bg-zinc-200 shadow-2xl transition-all">REGISTRAR RESULTADO</button>
      </div>

      <div className="space-y-8">
        <h3 className="text-2xl font-black italic uppercase tracking-tighter">Logs de Operação</h3>
        <div className="space-y-4">
          {results.map(r => (
            <div key={r.id} className="p-8 bg-zinc-900/40 border border-zinc-800 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex gap-10">
                <div className="text-center md:text-left">
                  <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest italic">Tentativas</p>
                  <p className="text-xl font-black italic">{r.attempted}</p>
                </div>
                <div className="text-center md:text-left">
                  <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest italic">Trabalhadas</p>
                  <p className="text-xl font-black italic text-green-500">{r.worked}</p>
                </div>
                <div className="text-center md:text-left">
                  <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest italic">Falhas</p>
                  <p className="text-xl font-black italic text-red-600">{r.failed}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[10px] text-zinc-600 font-black uppercase">{new Date(r.timestamp).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
          {results.length === 0 && <p className="text-center p-10 text-zinc-600 italic font-black uppercase tracking-widest opacity-30">Nenhum registro encontrado</p>}
        </div>
      </div>
    </div>
  );
}

function AdminLogin({ onAuth }: { onAuth: () => void }) {
  const [pass, setPass] = useState("");
  return (
    <div className="max-w-md mx-auto py-32 space-y-10 text-center animate-in zoom-in duration-500">
       <div className="bg-red-600/10 p-12 rounded-[3.5rem] w-fit mx-auto border border-red-600/20"><Lock size={64} className="text-red-600" /></div>
       <div className="space-y-4">
          <h2 className="text-5xl font-black italic uppercase tracking-tighter leading-none">Terminal Líder</h2>
          <p className="text-zinc-600 text-sm font-black uppercase tracking-[0.5em] italic">Autenticação de Comando Kades</p>
       </div>
       <div className="space-y-6">
          <input 
            type="password" 
            placeholder="Chave Kades" 
            className="w-full bg-zinc-900/50 border border-zinc-800 p-10 rounded-[3rem] text-center text-3xl font-black italic outline-none focus:border-red-600 transition-all shadow-xl"
            value={pass}
            onChange={e => setPass(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && (pass === "kades2024" ? onAuth() : alert('Acesso Negado'))}
          />
          <button onClick={() => pass === "kades2024" ? onAuth() : alert('Acesso Negado')} className="w-full py-10 bg-white text-black font-black uppercase text-sm tracking-[0.6em] rounded-[2.5rem] shadow-2xl active:scale-95 transition-all">AUTENTICAR</button>
       </div>
    </div>
  );
}

function AdminPanel({ tasks, setTasks, library, setLibrary, onLogout }: any) {
  const [tab, setTab] = useState<'MISSIONS' | 'LIBRARY'>('MISSIONS');
  const [newM, setNewM] = useState({ title: '', description: '', type: 'APPLY' as const });
  const [newL, setNewL] = useState({ title: '', desc: '', url: '', category: 'Cursos Profissionais', type: 'CURSO' as any });

  const addM = () => {
    if(!newM.title) return;
    setTasks([{ ...newM, id: Date.now().toString(), deadlineDays: 1, completed: false, dateAdded: new Date().toISOString() }, ...tasks]);
    setNewM({ title: '', description: '', type: 'APPLY' });
    alert('Missão implantada.');
  };

  const addL = () => {
    if(!newL.title || !newL.url) return;
    setLibrary([{ ...newL, id: Date.now().toString() }, ...library]);
    setNewL({ title: '', desc: '', url: '', category: 'Cursos Profissionais', type: 'CURSO' });
    alert('Material adicionado ao Arsenal.');
  };

  return (
    <div className="max-w-6xl mx-auto space-y-16 pb-28">
       <div className="flex flex-col md:flex-row md:items-center justify-between gap-10 border-b border-zinc-900 pb-12">
          <div className="space-y-4">
             <h2 className="text-6xl font-black italic uppercase tracking-tighter leading-none">Comando Kades</h2>
             <p className="text-zinc-500 text-xs font-black uppercase tracking-[0.6em]">Protocolo Kades Network v1.1</p>
          </div>
          <button onClick={onLogout} className="px-8 py-4 bg-zinc-900 border border-zinc-800 rounded-2xl text-zinc-500 hover:text-red-500 font-black uppercase text-[10px] tracking-widest transition-all flex items-center gap-3">
             <LogOutIcon size={18} /> DESCONECTAR
          </button>
       </div>

       <div className="flex gap-4 mb-10">
         <button onClick={() => setTab('MISSIONS')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${tab === 'MISSIONS' ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-500'}`}>Missões</button>
         <button onClick={() => setTab('LIBRARY')} className={`px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${tab === 'LIBRARY' ? 'bg-white text-black' : 'bg-zinc-900 text-zinc-500'}`}>Gerenciar Arsenal</button>
       </div>

       {tab === 'MISSIONS' ? (
         <div className="premium-card p-12 rounded-[4rem] space-y-10 shadow-2xl border-2 border-red-600/20">
            <h4 className="text-xs font-black uppercase tracking-[0.5em] italic text-red-600">Lançar Nova Missão Geral</h4>
            <div className="space-y-6">
               <input placeholder="Título da Missão" className="w-full bg-black border border-zinc-800 p-8 rounded-3xl outline-none focus:border-red-600 font-bold" value={newM.title} onChange={e=>setNewM({...newM, title: e.target.value})} />
               <textarea placeholder="Instruções..." className="w-full bg-black border border-zinc-800 p-8 rounded-3xl outline-none focus:border-red-600 h-40 text-sm font-medium resize-none" value={newM.description} onChange={e=>setNewM({...newM, description: e.target.value})} />
               <button onClick={addM} className="w-full py-8 bg-white text-black font-black uppercase text-sm tracking-[0.4em] rounded-[2rem] hover:bg-zinc-200">PUBLICAR MISSÃO</button>
            </div>
         </div>
       ) : (
         <div className="premium-card p-12 rounded-[4rem] space-y-10 shadow-2xl border-2 border-red-600/20">
            <h4 className="text-xs font-black uppercase tracking-[0.5em] italic text-red-600">Adicionar Material ao Arsenal</h4>
            <div className="space-y-6 grid grid-cols-1 md:grid-cols-2 gap-6">
               <div className="md:col-span-2 space-y-2">
                 <label className="text-[10px] font-black uppercase text-zinc-600 ml-4">Título do Material</label>
                 <input placeholder="Ex: Pack de Stories Lifestyle" className="w-full bg-black border border-zinc-800 p-6 rounded-2xl outline-none focus:border-red-600 font-bold" value={newL.title} onChange={e=>setNewL({...newL, title: e.target.value})} />
               </div>
               <div className="md:col-span-2 space-y-2">
                 <label className="text-[10px] font-black uppercase text-zinc-600 ml-4">Link (Drive/Udemy/Etc)</label>
                 <input placeholder="https://..." className="w-full bg-black border border-zinc-800 p-6 rounded-2xl outline-none focus:border-red-600 font-bold" value={newL.url} onChange={e=>setNewL({...newL, url: e.target.value})} />
               </div>
               <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase text-zinc-600 ml-4">Categoria</label>
                 <select className="w-full bg-black border border-zinc-800 p-6 rounded-2xl outline-none font-black text-sm" value={newL.category} onChange={e=>setNewL({...newL, category: e.target.value})}>
                   <option>Cursos Profissionais</option>
                   <option>Marketing & Negócios</option>
                   <option>Edição de Vídeo</option>
                   <option>Templates & Capas</option>
                   <option>Recursos Visuais</option>
                   <option>Sons e Efeitos</option>
                   <option>Inteligência Artificial</option>
                   <option>Bônus Exclusivos</option>
                 </select>
               </div>
               <div className="space-y-2">
                 <label className="text-[10px] font-black uppercase text-zinc-600 ml-4">Tipo</label>
                 <select className="w-full bg-black border border-zinc-800 p-6 rounded-2xl outline-none font-black text-sm" value={newL.type} onChange={e=>setNewL({...newL, type: e.target.value as any})}>
                   <option value="CURSO">CURSO</option>
                   <option value="PACK">PACK</option>
                   <option value="LINK">LINK</option>
                   <option value="BÔNUS">BÔNUS</option>
                 </select>
               </div>
               <div className="md:col-span-2 space-y-2">
                 <label className="text-[10px] font-black uppercase text-zinc-600 ml-4">Breve Descrição</label>
                 <textarea placeholder="Para que serve este material..." className="w-full bg-black border border-zinc-800 p-6 rounded-2xl outline-none focus:border-red-600 h-24 text-sm resize-none" value={newL.desc} onChange={e=>setNewL({...newL, desc: e.target.value})} />
               </div>
               <button onClick={addL} className="md:col-span-2 py-8 bg-white text-black font-black uppercase text-sm tracking-[0.4em] rounded-[2rem] hover:bg-zinc-200">ADICIONAR MATERIAL</button>
            </div>
         </div>
       )}
    </div>
  );
}

// --- Helper UI Components ---

function NavBtn({ icon: Icon, label, active, onClick }: any) {
  return (
    <button onClick={onClick} className={`flex flex-col items-center justify-center transition-all ${active ? 'text-red-600 scale-110' : 'text-zinc-600 opacity-60'}`}>
      <div className={`p-2.5 rounded-xl ${active ? 'bg-red-600/10' : ''}`}><Icon size={22} strokeWidth={active ? 3 : 2} /></div>
      <span className="text-[8px] font-black uppercase mt-1 tracking-tighter">{label}</span>
    </button>
  );
}

function DesktopNavBtn({ label, active, onClick }: any) {
  return (
    <button onClick={onClick} className={`relative py-3 px-1 text-[11px] font-black uppercase tracking-[0.2em] transition-all hover:text-red-500 italic ${active ? 'text-red-500' : 'text-zinc-500'}`}>
      {label}
      {active && <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-red-600 rounded-full shadow-[0_0_10px_rgba(220,38,38,0.5)]" />}
    </button>
  );
}

function SidebarBtn({ label, icon: Icon, onClick, className = "" }: any) {
  return (
    <button onClick={onClick} className={`w-full flex items-center gap-6 p-6 bg-zinc-900/40 rounded-[2rem] border border-zinc-800 font-black text-left active:scale-95 transition-all uppercase tracking-[0.2em] group ${className}`}>
      <div className="p-3 bg-black rounded-xl group-hover:bg-red-600 group-hover:text-white transition-all"><Icon size={22} /></div>
      {label}
    </button>
  );
}

function MetricCard({ label, value, icon: Icon, color = "text-zinc-200" }: any) {
  return (
    <div className="bg-zinc-900/50 p-6 rounded-[2rem] border border-[var(--border-color)] flex items-center gap-6 shadow-xl premium-card min-w-[160px]">
       <div className={`p-3 bg-black rounded-xl border border-zinc-800 shadow-inner ${color}`}><Icon size={24} strokeWidth={2.5} /></div>
       <div>
          <p className="text-[9px] font-black text-zinc-600 uppercase tracking-widest italic">{label}</p>
          <p className={`text-2xl font-black italic tracking-tighter leading-none tabular-nums ${color}`}>{value}</p>
       </div>
    </div>
  );
}

function IntroAnimation() {
  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center overflow-hidden">
      <div className="relative flex flex-col items-center animate-in zoom-in duration-1000">
        <div className="text-[200px] md:text-[300px] font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-zinc-100 via-zinc-400 to-zinc-100 intro-logo" style={{ filter: 'drop-shadow(0 0 80px rgba(220,38,38,0.4))' }}>K</div>
        <div className="absolute inset-0 flex items-center justify-center scale-150 blur-[120px] opacity-30 bg-red-600 rounded-full animate-pulse" />
      </div>
      <div className="mt-12 text-center space-y-4 opacity-0 animate-[fade-in_1s_ease-in_2.2s_forwards]">
        <h1 className="text-4xl md:text-5xl font-black tracking-[0.8em] uppercase text-zinc-200 italic">KADES</h1>
        <p className="text-red-600 text-[12px] md:text-sm font-black tracking-[1em] uppercase">SISTEMA ATIVO: PROTOCOLO KADES NETWORK</p>
      </div>
      <style>{`
        .intro-logo { animation: logo-spin 3.2s cubic-bezier(0.23, 1, 0.32, 1) forwards; transform-style: preserve-3d; }
        @keyframes logo-spin { 0% { transform: rotateY(120deg) scale(0.3); opacity: 0; filter: brightness(3) blur(20px); } 50% { transform: rotateY(0deg) scale(1.1); opacity: 1; filter: brightness(1) blur(0); } 100% { transform: scale(1); color: #dc2626; } }
        @keyframes fade-in { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}

function Onboarding({ onComplete }: { onComplete: (profile: UserProfile) => void }) {
  const [p, setP] = useState<UserProfile>(INITIAL_PROFILE);
  const [step, setStep] = useState(1);
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-red-900/15 via-black to-black">
      <div className="max-w-2xl w-full bg-zinc-900/80 backdrop-blur-3xl p-16 md:p-24 rounded-[5rem] border border-zinc-800 space-y-16 shadow-2xl animate-in zoom-in-95 duration-1000 text-center">
         <div className="space-y-6">
            <div className="bg-red-600 rounded-[2rem] w-20 h-20 flex items-center justify-center shadow-lg mx-auto"><Zap size={40} fill="white" /></div>
            <h1 className="text-5xl font-black italic uppercase tracking-tighter leading-none">KADES</h1>
            <p className="text-zinc-600 text-xs font-black uppercase tracking-[1em] italic">RECRUTAMENTO NETWORK</p>
         </div>
         {step === 1 && (
           <div className="space-y-12 animate-in fade-in slide-in-from-bottom-10">
             <div className="space-y-4">
               <label className="text-xs font-black uppercase text-zinc-500 tracking-[0.5em] italic">QUAL SEU CODINOME?</label>
               <input placeholder="Ex: Felipe K." className="w-full bg-zinc-950 border border-zinc-800 p-10 rounded-[3rem] text-3xl focus:border-red-600 outline-none font-black italic text-center transition-all shadow-inner" value={p.name} onChange={e=>setP({...p, name: e.target.value})} />
             </div>
             <button onClick={()=>setStep(2)} disabled={!p.name} className="w-full py-10 bg-red-600 text-white rounded-[4rem] font-black uppercase text-sm tracking-[0.8em] shadow-2xl active:scale-95 btn-primary">PRÓXIMO</button>
           </div>
         )}
         {step === 2 && (
           <div className="space-y-12 animate-in fade-in slide-in-from-bottom-10">
              <div className="space-y-4">
                 <label className="text-xs font-black uppercase text-zinc-500 tracking-[0.5em] italic">META MENSAL (R$)</label>
                 <input placeholder="Ex: 20.000" className="w-full bg-black border border-zinc-800 p-10 rounded-[3rem] text-5xl font-black italic outline-none focus:border-red-600 text-center shadow-inner tabular-nums" value={p.monthlyGoal} onChange={e=>setP({...p, monthlyGoal: e.target.value})} />
                 <input placeholder="FOCO DIÁRIO (HORAS)" className="w-full bg-black border border-zinc-800 p-10 rounded-[3rem] text-5xl font-black italic outline-none focus:border-red-600 text-center shadow-inner tabular-nums" value={p.dailyTime} onChange={e=>setP({...p, dailyTime: e.target.value})} />
              </div>
              <button onClick={()=>onComplete(p)} className="w-full py-10 bg-red-600 rounded-[4rem] font-black uppercase text-sm tracking-[0.8em] shadow-2xl active:scale-95 btn-primary">FINALIZAR ALISTAMENTO</button>
           </div>
         )}
      </div>
    </div>
  );
}
