import Typewriter from 'typewriter-effect';

export default function TypingHero() {
    return (
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-400 to-blue-400">
            <Typewriter
                options={{
                    strings: [
                        'Publication-Ready',
                        'IEEE Formatted',
                        'APA Formatted',
                        'Springer Ready',
                        'Hackathon Winner',
                    ],
                    autoStart: true,
                    loop: true,
                    delay: 60,
                    deleteSpeed: 40,
                }}
            />
        </span>
    );
}