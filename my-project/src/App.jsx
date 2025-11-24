import React, { useState } from 'react';
import { 
  Search, Clock, BookOpen, Menu, X, ChevronRight, 
  LayoutGrid, Monitor, PlayCircle, Briefcase, Box, 
  ArrowLeft, Folder, FileEdit, Headphones, MonitorPlay
} from 'lucide-react';

// --- Mock Data & Configuration ---

const VIEW_DASHBOARD = 'dashboard';
const VIEW_CLASS = 'class';
const VIEW_MODULE = 'module';

const COURSES_RECENT = [
  { id: 1, title: "CCNA 2020 200-125 Video Boot Camp", color: "pink" },
  { id: 2, title: "Diseño 2D", color: "beige", onClickView: VIEW_CLASS } // Link to Class View
];

const COURSES_ALL = [
  { id: 3, title: "CCNA 2020 200-125 Video Boot Camp", color: "pink" },
  { id: 4, title: "Powerful Business Writing: How to Write Concisely", color: "beige" },
  { id: 5, title: "Certified Six Sigma Yellow Belt Training", color: "purple" },
  { id: 6, title: "How to Design a Room in 10 Easy Steps", color: "green" }
];

// Data specifically for "Arte 2D" Class View
const CLASS_RESOURCES_RECENT = [
  { id: 101, title: "Modulo 1", type: "folder", color: "beige", onClickView: VIEW_MODULE },
  { id: 102, title: "Actividad 5", type: "activity", color: "purple" },
  { id: 103, title: "Clase Virtual 15/07/2025", type: "virtual", color: "pink" },
];

const CLASS_RESOURCES_ALL = [
  { id: 201, title: "CCNA 2020 200-125 Video Boot Camp", color: "pink" },
  { id: 202, title: "Powerful Business Writing", color: "beige" },
  { id: 203, title: "Certified Six Sigma Yellow Belt", color: "purple" },
  { id: 204, title: "How to Design a Room", color: "green" },
];

// Utility for color mapping
const getColorClasses = (colorType) => {
  const colors = {
    pink: "bg-[#F2C6C2] text-stone-800",
    beige: "bg-[#F5E1C0] text-stone-800",
    purple: "bg-[#D6D6F5] text-stone-800",
    green: "bg-[#BDEFDB] text-stone-800",
    default: "bg-gray-100 text-stone-800"
  };
  return colors[colorType] || colors.default;
};

// --- Shared Components ---

const Logo = ({ onClick }) => (
  <div onClick={onClick} className="w-16 h-16 bg-stone-100 rounded-xl flex items-center justify-center shadow-sm border border-stone-200 flex-shrink-0 cursor-pointer hover:bg-stone-200 transition-colors">
    <svg viewBox="0 0 24 24" className="w-10 h-10 text-stone-800" fill="currentColor">
      <path d="M4 4h4v16H4zM10 4h4v6h-4zM10 14h4v6h-4zM16 4h4v16h-4z" />
      <path d="M4 10h16v4H4z" stroke="white" strokeWidth="1" />
    </svg>
  </div>
);

const CourseCard = ({ title, color, onClick }) => (
  <div 
    onClick={onClick}
    className={`
      ${getColorClasses(color)} 
      p-8 rounded-[2rem] h-48 flex items-center 
      transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer
      shadow-sm/50
    `}
  >
    <h3 className="text-xl font-medium leading-snug md:text-lg lg:text-xl">
      {title}
    </h3>
  </div>
);

const FilterPill = ({ icon: Icon, label, active }) => (
  <button className={`
    flex items-center gap-2 px-5 py-3 rounded-full text-sm font-medium transition-all
    ${active 
      ? 'bg-stone-900 text-white shadow-md' 
      : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-50 hover:border-stone-300'}
  `}>
    {Icon && <Icon size={18} />}
    {label}
  </button>
);

const ResourceRowCard = ({ title, color, type, onClick }) => {
  let Icon = Folder;
  if (type === 'activity') Icon = FileEdit;
  if (type === 'virtual') Icon = Headphones;

  return (
    <div 
      onClick={onClick}
      className={`
        ${getColorClasses(color)}
        p-4 sm:p-6 rounded-2xl flex items-center gap-4 cursor-pointer
        transition-transform hover:scale-[1.02] active:scale-[0.98]
      `}
    >
      <div className="opacity-50">
        <Icon size={24} />
      </div>
      <span className="font-medium text-stone-800 text-lg">{title}</span>
    </div>
  );
};

const ModuleContentBlock = () => (
  <div className="bg-[#F3EADD] p-8 rounded-[2rem] text-stone-800 leading-relaxed space-y-6 font-medium text-lg shadow-sm">
    <p>La importancia del arte en videojuegos. Niveles de arte. Aplicación del arte en videojuegos.</p>
    <p>Pixelación y vectorización. La importancia de los borradores. Línea. Formas simples. Luces y sombras.</p>
    <p>Figura humana: Proporciones del cuerpo, línea de acción y ejes de gravedad. Anatomía de animales. La importancia de la silueta.</p>
    <p>La importancia de las referencias</p>
  </div>
);

// --- Views ---

// 1. DASHBOARD VIEW
const DashboardView = ({ onNavigate }) => (
  <div className="flex flex-col gap-12 animate-in fade-in duration-500">
    <header className="flex flex-col md:flex-row gap-6 items-start md:items-center">
      <div className="hidden lg:block">
        <Logo onClick={() => onNavigate(VIEW_DASHBOARD)} />
      </div>
      <div>
        <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold uppercase tracking-tight text-stone-900 leading-tight max-w-3xl">
          Tecnicatura Universitaria en Desarrollo y Producción de Videojuegos
        </h1>
      </div>
    </header>

    <section>
      <h2 className="text-stone-600 text-sm font-semibold uppercase tracking-wider mb-6 ml-1">
        Ultimos cursos vistos
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {COURSES_RECENT.map((course) => (
          <CourseCard 
            key={course.id} 
            {...course} 
            onClick={() => course.onClickView ? onNavigate(course.onClickView) : null}
          />
        ))}
      </div>
    </section>

    <section>
      <h2 className="text-stone-600 text-sm font-semibold uppercase tracking-wider mb-6 ml-1">
        Todos los cursos
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {COURSES_ALL.map((course) => (
          <CourseCard key={course.id} {...course} />
        ))}
      </div>
    </section>
  </div>
);

// 2. CLASS VIEW (Arte 2D)
const ClassView = ({ onNavigate }) => (
  <div className="flex flex-col gap-8 animate-in slide-in-from-right-8 duration-500">
    <header className="flex items-center gap-6">
      <div className="hidden lg:block">
        <Logo onClick={() => onNavigate(VIEW_DASHBOARD)} />
      </div>
      <div className="flex flex-col">
        <button onClick={() => onNavigate(VIEW_DASHBOARD)} className="flex items-center text-stone-400 hover:text-stone-600 text-sm mb-1 transition-colors w-fit">
          <ArrowLeft size={16} className="mr-1" /> Volver al inicio
        </button>
        <h1 className="text-3xl md:text-4xl font-bold text-stone-900">Arte 2D</h1>
      </div>
    </header>

    {/* Filter Bar */}
    <div className="flex flex-wrap gap-3 overflow-x-auto pb-2 no-scrollbar">
      <FilterPill icon={LayoutGrid} label="All" active />
      <FilterPill icon={Monitor} label="Clase Virtual" />
      <FilterPill icon={PlayCircle} label="Material" />
      <FilterPill icon={Briefcase} label="Tarea" />
      <FilterPill icon={Box} label="Interior" />
    </div>

    {/* Recent Resources Grid */}
    <section>
      <h2 className="text-stone-600 text-sm font-semibold uppercase tracking-wider mb-6 ml-1">
        Ultimos recursos vistos de la materia
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {CLASS_RESOURCES_RECENT.map((resource) => (
           <ResourceRowCard 
             key={resource.id} 
             {...resource} 
             onClick={() => resource.onClickView ? onNavigate(resource.onClickView) : null}
           />
        ))}
      </div>
    </section>

    {/* All Resources Grid */}
    <section>
      <h2 className="text-stone-600 text-sm font-semibold uppercase tracking-wider mb-6 ml-1">
        Todos los recursos de la materia
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CLASS_RESOURCES_ALL.map((resource) => (
          <CourseCard key={resource.id} {...resource} />
        ))}
      </div>
    </section>
  </div>
);

// 3. MODULE VIEW (Modulo 1)
const ModuleView = ({ onNavigate }) => (
  <div className="flex flex-col gap-8 animate-in slide-in-from-right-8 duration-500">
    <header className="flex items-center gap-6">
       <div className="hidden lg:block">
        <Logo onClick={() => onNavigate(VIEW_DASHBOARD)} />
      </div>
      <div className="flex flex-col">
         <button onClick={() => onNavigate(VIEW_CLASS)} className="flex items-center text-stone-400 hover:text-stone-600 text-sm mb-1 transition-colors w-fit">
          <ArrowLeft size={16} className="mr-1" /> Volver a Arte 2D
        </button>
        <h1 className="text-3xl md:text-4xl font-bold text-stone-900">Modulo 1</h1>
      </div>
    </header>

    <section>
      <h2 className="text-stone-600 text-sm font-semibold uppercase tracking-wider mb-4 ml-1">
        Indice
      </h2>
      <ModuleContentBlock />
    </section>

    <section>
      <h2 className="text-stone-600 text-sm font-semibold uppercase tracking-wider mb-4 ml-1">
        Objetivos
      </h2>
      
      {/* Objectives Container */}
      <div className="bg-[#F3EADD] p-8 rounded-[2rem] space-y-6 min-h-[400px]">
         <h3 className="text-xl font-medium text-stone-800">Objetivos Generales:</h3>
         
         {/* Slide Preview Mock */}
         <div className="w-full aspect-video bg-[#004d66] rounded-xl flex flex-col justify-center px-12 relative overflow-hidden shadow-inner group cursor-pointer">
            {/* Decorative sidebar on slide */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-[#005f7e] flex flex-col items-center justify-center gap-2 opacity-50">
               {[1,2,3,4].map(i => <div key={i} className="w-2 h-2 bg-white/20 rounded-full" />)}
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-white z-10">Clase 1</h1>
            
            {/* Hover overlay to simulate interaction */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                <MonitorPlay className="text-white opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-300 drop-shadow-lg" size={64} />
            </div>
         </div>
      </div>
    </section>
  </div>
);

// --- Main Layout Wrapper ---

export default function UniversityApp() {
  const [currentView, setCurrentView] = useState(VIEW_DASHBOARD);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Dynamic Sidebar Content based on View
  const getSidebarContent = () => {
    const isDashboard = currentView === VIEW_DASHBOARD;
    const searchTitle = isDashboard ? "carrera" : "materia";
    
    // Mock resources for sidebar
    const resources = isDashboard 
      ? [
          { id: 1, title: "Arte 2D - Modulo 2" },
          { id: 2, title: "Arte 2D - Modulo 1" },
          { id: 3, title: "Desarrollo 2 - Modulo 2" },
        ]
      : [
          { id: 1, title: "Modulo 1" },
          { id: 2, title: "Actividad 5" },
          { id: 3, title: "Clase Virtual 15/07/2025" },
        ];

    return { searchTitle, resources };
  };

  const { searchTitle, resources } = getSidebarContent();

  return (
    <div className="min-h-screen bg-[#FEFDF9] font-sans text-stone-900 selection:bg-stone-200 overflow-x-hidden">
      
      {/* Mobile Header */}
      <div className="lg:hidden p-6 flex justify-between items-center sticky top-0 bg-[#FEFDF9]/90 backdrop-blur-md z-50">
        <Logo onClick={() => setCurrentView(VIEW_DASHBOARD)} />
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 bg-stone-100 rounded-full hover:bg-stone-200 transition-colors"
        >
          {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-screen">
        
        {/* --- LEFT COLUMN: Main Content --- */}
        <main className="col-span-1 lg:col-span-8 p-6 lg:p-12 pb-32">
          {currentView === VIEW_DASHBOARD && <DashboardView onNavigate={setCurrentView} />}
          {currentView === VIEW_CLASS && <ClassView onNavigate={setCurrentView} />}
          {currentView === VIEW_MODULE && <ModuleView onNavigate={setCurrentView} />}
        </main>

        {/* --- RIGHT COLUMN: Sidebar --- */}
        <aside className={`
          fixed inset-0 z-40 bg-[#F5F0EB] lg:static lg:bg-[#F5F0EB] 
          lg:col-span-4 lg:block lg:min-h-[95vh] lg:m-4 lg:rounded-[3rem]
          p-8 lg:p-10 flex flex-col gap-12
          transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1)
          ${sidebarOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
        `}>
          
          <div className="lg:hidden flex justify-end mb-4">
             <button onClick={() => setSidebarOpen(false)}><X size={28}/></button>
          </div>

          <div className="space-y-6 mt-4 lg:mt-12">
            <div className="flex items-start gap-2">
              <BookOpen className="text-green-700 mt-1" size={24} />
              <h2 className="text-2xl font-medium text-stone-900 leading-tight">
                Busca en todo el <br /> contenido de la {searchTitle}
              </h2>
            </div>

            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="text-stone-400 group-focus-within:text-stone-600 transition-colors" size={20} />
              </div>
              <input 
                type="text" 
                className="
                  w-full py-4 pl-12 pr-4 
                  bg-[#FEFDF9] border border-transparent hover:border-stone-200 focus:border-stone-300
                  rounded-full shadow-sm text-stone-800 placeholder-stone-400
                  focus:outline-none focus:ring-2 focus:ring-stone-200/50
                  transition-all
                "
                placeholder="Buscar..."
              />
            </div>
          </div>

          <div className="flex-grow hidden lg:block"></div>

          <div className="mt-auto">
            <h3 className="text-stone-500 text-xs font-semibold uppercase tracking-wider mb-4">
              Ultimos recursos vistos
            </h3>
            <div className="flex flex-col gap-2">
              {resources.map((res) => (
                <div key={res.id} className="bg-[#FDFBF9] p-4 rounded-2xl flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer mb-3">
                  <div className="p-2 bg-transparent rounded-full border border-stone-300 text-stone-800">
                    <Clock size={20} strokeWidth={2} />
                  </div>
                  <span className="text-stone-700 font-medium text-sm md:text-base">{res.title}</span>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Mobile Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-30 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </div>
    </div>
  );
}