import { useEffect } from 'react';

export const useLenis = () => {
  useEffect(() => {
    const initLenis = async () => {
      try {
        const Lenis = (await import('lenis')).default;
        
        const lenis = new Lenis({
          duration: 1.2,
          easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
        });

        function raf(time: number) {
          lenis.raf(time);
          requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        return () => {
          lenis.destroy();
        };
      } catch (error) {
        console.log('Lenis initialization skipped:', error);
      }
    };

    initLenis();
  }, []);
};
