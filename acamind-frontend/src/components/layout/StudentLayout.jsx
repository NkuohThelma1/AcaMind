import Sidebar from './Sidebar';


const StudentLayout = ({ children }) => {
  return (
    <div className="min-h-screen bg-dark-50 dark:bg-dark-950 flex">
      <Sidebar />
      <main className="flex-1 min-w-0">
        {children}
      </main>
    </div>
  );
};

export default StudentLayout;