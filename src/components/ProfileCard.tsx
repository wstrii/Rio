import { useState } from 'react';
import { Button } from '@/components/ui/button';

interface ProfileCardProps {
  username: string;
  githubAvatar: string;
  discordUrl: string;
  githubUrl: string;
  quote: string;
}

const ProfileCard = ({ username, githubAvatar, discordUrl, githubUrl, quote }: ProfileCardProps) => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="flex flex-col items-center relative">
      <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-white text-black px-5 py-2.5 rounded-[20px] font-bold text-lg whitespace-nowrap shadow-lg">
        @{username}
        <div className="absolute top-full left-1/2 -ml-2 border-8 border-transparent border-t-white/90" />
      </div>

      <div 
        className="w-36 h-36 rounded-full bg-cover bg-center transition-transform hover:scale-105"
        style={{ 
          backgroundImage: `url(${githubAvatar})`,
          boxShadow: 'var(--glow-primary)'
        }}
      />

      <div 
        className="mt-5 bg-black/70 rounded-2xl px-4 py-3 border border-white/50 flex gap-4"
        style={{ boxShadow: 'var(--glow-strong)' }}
      >
        <a 
          href={discordUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-6 h-6 transition-all hover:scale-125"
          title="Discord"
        >
          <svg viewBox="0 0 24 24" className="w-full h-full fill-white">
            <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09-.01-.02-.04-.03-.07-.03-1.5.26-2.93.71-4.27 1.33-.01 0-.02.01-.03.02-2.72 4.07-3.47 8.03-3.1 11.95v.02c.01.02.02.04.04.05 1.8 1.32 3.53 2.12 5.24 2.65.03.01.06 0 .07-.02.4-.55.76-1.13 1.07-1.74.02-.04 0-.08-.04-.09-.57-.22-1.11-.48-1.64-.78-.04-.02-.04-.08-.01-.11.11-.08.22-.17.33-.25.02-.02.05-.02.07-.01 3.44 1.57 7.15 1.57 10.55 0 .02-.01.05-.01.07.01.11.09.22.17.33.26.04.03.04.09-.01.11-.52.31-1.07.56-1.64.78-.04.01-.05.06-.04.09.32.61.68 1.19 1.07 1.74.03.01.06.02.09.01 1.72-.53 3.45-1.33 5.25-2.65.02-.01.03-.03.04-.05.44-4.53-.73-8.46-3.1-11.95-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12 0-1.17.84-2.13 1.89-2.13 1.06 0 1.9.96 1.89 2.13 0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12 0-1.17.84-2.13 1.89-2.13 1.06 0 1.9.96 1.89 2.13 0 1.17-.83 2.12-1.89 2.12z"/>
          </svg>
        </a>
        <a 
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-6 h-6 transition-all hover:scale-125"
          title="Github"
        >
          <svg viewBox="0 0 24 24" className="w-full h-full fill-white">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.387.6.111.82-.261.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.385-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
          </svg>
        </a>
        <a 
          href="https://www.roblox.com/users/10168827977/profile"
          target="_blank"
          rel="noopener noreferrer"
          className="w-6 h-6 transition-all hover:scale-125"
          title="Roblox"
        >
          <svg viewBox="0.16 0 23.68 24" className="w-full h-full fill-white">
            <path d="M5.164 0L.16 18.928L18.836 24L23.84 5.072Zm8.747 15.354l-5.219-1.417l1.399-5.29l5.22 1.418l-1.4 5.29z"/>
          </svg>
        </a>
        <a 
          href="https://open.spotify.com/user/31rkvrg76kye7zgeg6ffogxciwhq?si=f3350a08d3db4794"
          target="_blank"
          rel="noopener noreferrer"
          className="w-6 h-6 transition-all hover:scale-125"
          title="Spotify"
        >
          <svg viewBox="0 0 24 24" className="w-full h-full fill-white">
            <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
          </svg>
        </a>
        <a 
          href="https://x.com/rioomr"
          target="_blank"
          rel="noopener noreferrer"
          className="w-6 h-6 transition-all hover:scale-125"
          title="X (Twitter)"
        >
          <svg viewBox="0 0 24 24" className="w-full h-full fill-white">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        </a>
      </div>

      <Button 
        variant="cyber"
        onClick={() => setShowInfo(!showInfo)}
        className="mt-4"
      >
        More Info
      </Button>

      {showInfo && (
        <div 
          className="mt-4 bg-black/70 border border-black/50 rounded-xl p-4 text-white text-sm max-w-[300px] text-center"
          style={{ boxShadow: 'var(--glow-primary)' }}
        >
          {quote}
        </div>
      )}
    </div>
  );
};

export default ProfileCard;
