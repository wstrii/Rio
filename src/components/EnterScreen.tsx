import { useState, useEffect } from 'react';

interface EnterScreenProps {
  onEnter: () => void;
}

const EnterScreen = ({ onEnter }: EnterScreenProps) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const handleClick = () => {
      setIsVisible(false);
      setTimeout(onEnter, 300);
    };

    document.addEventListener('click', handleClick, { once: true });

    return () => {
      document.removeEventListener('click', handleClick);
    };
  }, [onEnter]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-background flex items-center justify-center z-50 cursor-pointer animate-fadeIn">
      <div className="text-muted-foreground text-5xl font-bold">
        Click to Enter
      </div>
    </div>
  );
};

export default EnterScreen;
