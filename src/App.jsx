import SearchBox from "./Components/SearchBox";

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-400 via-blue-500 to-purple-600 flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8">
      <div className="absolute inset-0 bg-white/10 backdrop-blur-sm"></div>
      
      {/* Main content */}
      <div className="relative z-10 w-full max-w-lg flex-grow flex items-center justify-center">
        <SearchBox />
      </div>
      
      {/* Footer */}
      <footer className="relative z-10 mt-8 text-center">
        <p className="text-white/80 text-sm font-medium drop-shadow-sm">
          Made with ❤️ by Farwa Zafar
        </p>
      </footer>
    </div>
  );
}

export default App;
