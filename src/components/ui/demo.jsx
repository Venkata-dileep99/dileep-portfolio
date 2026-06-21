import { useEffect, useState } from 'react';
import { GLSLHills } from "./glsl-hills";

export default function DemoOne() {
  const [text1, setText1] = useState('');
  const [text2, setText2] = useState('');
  const [showCursor1, setShowCursor1] = useState(true);
  const [showCursor2, setShowCursor2] = useState(false);

  useEffect(() => {
    const line1 = "Venkata Dileep";
    const line2 = "Data Scientist";
    
    let index1 = 0;
    let index2 = 0;
    let timer1, timer2;

    const typeLine1 = () => {
      if (index1 < line1.length) {
        setText1(line1.substring(0, index1 + 1));
        index1++;
        timer1 = setTimeout(typeLine1, 100);
      } else {
        setShowCursor1(false);
        setShowCursor2(true);
        timer2 = setTimeout(typeLine2, 300);
      }
    };

    const typeLine2 = () => {
      if (index2 < line2.length) {
        setText2(line2.substring(0, index2 + 1));
        index2++;
        timer2 = setTimeout(typeLine2, 100);
      }
    };

    typeLine1();

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  return (
    <div className="relative flex h-screen w-screen flex-col items-center justify-center overflow-hidden bg-white text-black">
      <GLSLHills />
      <div className="space-y-4 pointer-events-none z-10 text-center absolute px-4 font-Outfit">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight min-h-[60px] md:min-h-[80px] leading-tight">
          {text1}
          {showCursor1 && <span className="animate-pulse ml-1 text-black">|</span>}
        </h1>
        <h2 className="text-3xl md:text-5xl font-light text-black/80 min-h-[40px] md:min-h-[60px] leading-tight">
          {text2}
          {showCursor2 && <span className="animate-pulse ml-1 text-black">|</span>}
        </h2>
      </div> 
    </div>
  );
}
