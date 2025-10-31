
import React from 'react';
import type { PortfolioData } from '../types';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { UserIcon } from './icons/UserIcon';
import { CodeIcon } from './icons/CodeIcon';
import { ProjectIcon } from './icons/ProjectIcon';

interface PortfolioViewProps {
  data: PortfolioData;
  onReset: () => void;
}

export const PortfolioView: React.FC<PortfolioViewProps> = ({ data, onReset }) => {
  return (
    <div className="w-full max-w-4xl mx-auto animate-fade-in">
        <header className="text-center mb-12">
            <img 
                src="https://picsum.photos/150/150" 
                alt="Foto de perfil" 
                className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-cyan-500 shadow-lg"
            />
            <h1 className="text-5xl font-extrabold text-white">{data.fullName}</h1>
            <h2 className="text-2xl font-light text-cyan-400 mt-1">{data.headline}</h2>
        </header>

        <main className="space-y-10">
            <Card>
                <Card.Header>
                    <UserIcon />
                    <Card.Title>Sobre Mí</Card.Title>
                </Card.Header>
                <Card.Content>
                    <p className="text-gray-300 leading-relaxed">{data.professionalSummary}</p>
                </Card.Content>
            </Card>

            <Card>
                <Card.Header>
                    <CodeIcon />
                    <Card.Title>Habilidades Técnicas</Card.Title>
                </Card.Header>
                <Card.Content>
                    <div className="flex flex-wrap gap-3">
                        {data.skills.map((skill, index) => (
                            <span key={index} className="bg-gray-700 text-cyan-300 text-sm font-medium px-4 py-2 rounded-full shadow-md">
                                {skill}
                            </span>
                        ))}
                    </div>
                </Card.Content>
            </Card>

            <Card>
                <Card.Header>
                    <ProjectIcon />
                    <Card.Title>{data.project.name}</Card.Title>
                </Card.Header>
                <Card.Content>
                    <p className="text-gray-300 mb-4 leading-relaxed">{data.project.description}</p>
                    <h4 className="font-semibold text-gray-200 mb-2">Tecnologías Utilizadas:</h4>
                    <div className="flex flex-wrap gap-2">
                        {data.project.technologies.map((tech, index) => (
                             <span key={index} className="bg-gray-800 text-gray-400 text-xs font-mono px-3 py-1 rounded-md">
                                {tech}
                            </span>
                        ))}
                    </div>
                </Card.Content>
            </Card>
        </main>
        
        <footer className="text-center mt-12">
            <Button onClick={onReset} variant="secondary">Volver a empezar</Button>
        </footer>
    </div>
  );
};
