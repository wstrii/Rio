import { useState } from 'react';
import MatrixRain from '@/components/MatrixRain';
import EnterScreen from '@/components/EnterScreen';
import ProfileCard from '@/components/ProfileCard';

const Index = () => {
  const [hasEntered, setHasEntered] = useState(false);
  const [audioStarted, setAudioStarted] = useState(false);

  const handleEnter = () => {
    setHasEntered(true);
    // Start audio when user enters
    const audio = document.getElementById('background-audio') as HTMLAudioElement;
    if (audio && !audioStarted) {
      audio.volume = 0.1;
      audio.play().catch(err => console.log('Audio play failed:', err));
      setAudioStarted(true);
    }
  };

  return (
    <>
      <MatrixRain />
      
      {!hasEntered && <EnterScreen onEnter={handleEnter} />}
      
      {hasEntered && (
        <div className="fixed inset-0 flex items-center justify-center z-10">
          <ProfileCard
            username="Wisteria"
            githubAvatar="/profile.png"
            discordUrl="https://discord.com/users/1426753808968716338"
            githubUrl="https://github.com/wstrii"
            quote='"The pain you feel today will be the strength you will have tomorrow." - Ken Kaneki.'
          />
        </div>
      )}

      {/* Hidden audio player - replace with your music file URL */}
      <audio 
        id="background-audio" 
        loop 
        preload="auto"
      >
        <source src="/music.mp3" type="audio/mpeg" />
      </audio>
    </>
  );
};

export default Index;
