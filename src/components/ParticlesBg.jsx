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
                        grab: { distance: 150, links: { opacity: 0.4 } },
                        push: { quantity: 2 },
                    },
                },
                particles: {
                    color: { value: '#6366f1' },
                    links: {
                        color: '#6366f1',
                        distance: 150,
                        enable: true,
                        opacity: 0.15,
                        width: 1,
                    },
                    move: {
                        enable: true,
                        speed: 0.6,
                        direction: 'none',
                        outModes: { default: 'bounce' },
                    },
                    number: { value: 50, density: { enable: true, area: 900 } },
                    opacity: { value: 0.25 },
                    shape: { type: 'circle' },
                    size: { value: { min: 1, max: 2.5 } },
                },
                detectRetina: true,
            }}
        />
    );
}