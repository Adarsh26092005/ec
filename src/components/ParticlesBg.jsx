import { useCallback } from 'react';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';

export default function ParticlesBg() {
    const init = useCallback(async (engine) => {
        await loadSlim(engine);
    }, []);

    return (
        <Particles
            id="tsparticles"
            init={init}
            style={{ position: 'absolute', inset: 0, zIndex: 0 }}
            options={{
                background: { color: { value: 'transparent' } },
                fpsLimit: 60,
                interactivity: {
                    events: {
                        onHover: { enable: true, mode: 'grab' },
                        onClick: { enable: true, mode: 'push' },
                    },
                    modes: {
                        grab: { distance: 180, links: { opacity: 0.8 } },
                        push: { quantity: 4 },
                    },
                },
                particles: {
                    color: { value: '#6366f1' },
                    links: {
                        color: '#818cf8',
                        distance: 150,
                        enable: true,
                        opacity: 0.5,
                        width: 1.2,
                    },
                    move: {
                        enable: true,
                        speed: 1.2,
                        direction: 'none',
                        outModes: { default: 'bounce' },
                    },
                    number: { value: 90, density: { enable: true, area: 800 } },
                    opacity: { value: 0.6 },
                    shape: { type: 'circle' },
                    size: { value: { min: 1.5, max: 4 } },
                },
                detectRetina: true,
            }}
        />
    );
}