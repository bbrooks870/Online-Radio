import { Outlet } from "react-router-dom";
import Sidebar from "./components/Shared/Sidebar";
import Player from "./components/Player/Player";
import MobileTopBar from "./components/Shared/MobileTopBar";

const App = () => {
  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden pb-16 lg:pb-0">
      {/* Mobile top header - only visible below lg */}
      <MobileTopBar />
      {/* Main layout: sidebar + content */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8 pb-20 lg:pb-8">
          <Outlet />
        </main>
      </div>
      {/* Player bar - always at bottom */}
      <Player />
    </div>
  );
};

export default App;
