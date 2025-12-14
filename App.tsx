import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Dashboard from './screens/Dashboard'; 
import GameSelection from './screens/GameSelection';
import GameIntro from './screens/GameIntro';
import GameEngine from './screens/GameEngine';
import GameResultScreen from './screens/GameResult';
import Settings from './screens/Settings';
import Achievements from './screens/Achievements';
import Login from './screens/Login';
import Tests from './screens/Tests';
import Blog from './screens/Blog';
import About from './screens/About';
import { Screen, GameType, GameResult, UserSettings, GameDifficulty } from './types';
import { GAMES } from './constants';

const App: React.FC = () => {
  // STRICT REQUIREMENT: Initial screen MUST be DASHBOARD
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.DASHBOARD);
  const [activeGameType, setActiveGameType] = useState<GameType | null>(null);
  const [activeDifficulty, setActiveDifficulty] = useState<GameDifficulty>(GameDifficulty.EASY);
  const [lastGameResult, setLastGameResult] = useState<GameResult | null>(null);
  const [history, setHistory] = useState<GameResult[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const [settings, setSettings] = useState<UserSettings>({
    soundEnabled: true,
    musicEnabled: true,
    largeText: false,
  });

  useEffect(() => {
    const saved = localStorage.getItem('brainGameHistory');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const saveHistory = (newHistory: GameResult[]) => {
    setHistory(newHistory);
    localStorage.setItem('brainGameHistory', JSON.stringify(newHistory));
  };

  const handleStartFromLanding = () => {
    setCurrentScreen(Screen.GAME_SELECTION);
  };

  const handleSelectGame = (gameId: GameType) => {
    setActiveGameType(gameId);
    setCurrentScreen(Screen.GAME_INTRO);
  };

  const handleStartGame = (difficulty: GameDifficulty) => {
    setActiveDifficulty(difficulty);
    setCurrentScreen(Screen.GAME_PLAY);
  };

  const handleFinishGame = (score: number, correctCount: number, totalCount: number) => {
    if (!activeGameType) return;

    const accuracy = totalCount > 0 ? correctCount / totalCount : 0;
    let stars: 1 | 2 | 3 = 1;
    if (accuracy > 0.9) stars = 3;
    else if (accuracy > 0.6) stars = 2;

    const result: GameResult = {
      gameType: activeGameType,
      difficulty: activeDifficulty,
      score,
      correctCount,
      totalCount,
      stars,
      date: new Date().toISOString(),
    };

    setLastGameResult(result);
    saveHistory([...history, result]);
    setCurrentScreen(Screen.GAME_RESULT);
  };

  const handleExitGame = () => {
    setCurrentScreen(Screen.GAME_SELECTION);
    setActiveGameType(null);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case Screen.DASHBOARD:
        return <Dashboard onStart={handleStartFromLanding} />;
      
      case Screen.LOGIN:
        return <Login onLoginSuccess={() => setCurrentScreen(Screen.GAME_SELECTION)} onNavigate={setCurrentScreen} />;
        
      case Screen.GAME_SELECTION:
        return <GameSelection onSelectGame={handleSelectGame} />;
      
      case Screen.GAME_INTRO:
        const game = GAMES.find(g => g.id === activeGameType);
        if (!game) return null;
        return <GameIntro game={game} onStart={handleStartGame} onBack={() => setCurrentScreen(Screen.GAME_SELECTION)} />;
      
      case Screen.GAME_PLAY:
        if (!activeGameType) return null;
        return (
          <GameEngine 
            gameType={activeGameType} 
            difficulty={activeDifficulty}
            onFinish={handleFinishGame} 
            onExit={handleExitGame} 
          />
        );

      case Screen.GAME_RESULT:
        if (!lastGameResult) return null;
        return (
          <GameResultScreen 
            result={lastGameResult} 
            onReplay={() => handleStartGame(lastGameResult.difficulty)} 
            onHome={() => setCurrentScreen(Screen.GAME_SELECTION)} 
          />
        );

      case Screen.SETTINGS:
        return (
          <Settings 
            settings={settings} 
            onUpdateSettings={setSettings} 
            onBack={() => setCurrentScreen(Screen.GAME_SELECTION)} 
          />
        );

      case Screen.ACHIEVEMENTS:
        return (
          <Achievements 
            history={history} 
            onBack={() => setCurrentScreen(Screen.GAME_SELECTION)} 
          />
        );
      
      case Screen.TESTS:
        return <Tests />;

      case Screen.BLOG:
        return <Blog />;

      case Screen.ABOUT:
        return <About />;

      default:
        return <Dashboard onStart={handleStartFromLanding} />;
    }
  };

  return (
    <div className={`min-h-screen bg-[#F5F7FA] font-sans text-gray-800 ${settings.largeText ? 'text-xl' : ''}`}>
      {/* Sidebar Overlay */}
      <Sidebar 
        isOpen={isMenuOpen} 
        onClose={() => setIsMenuOpen(false)} 
        onNavigate={setCurrentScreen}
        currentScreen={currentScreen}
      />

      {currentScreen !== Screen.GAME_PLAY && (
        <Header 
          onNavigate={setCurrentScreen} 
          currentScreen={currentScreen} 
          onToggleMenu={() => setIsMenuOpen(true)}
        />
      )}
      <main>
        {renderScreen()}
      </main>
    </div>
  );
};

export default App;