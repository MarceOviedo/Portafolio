
import type { Question } from './types';

export const portfolioQuestions: Question[] = [
  {
    id: 'fullName',
    label: '¿Cuál es tu nombre completo?',
    placeholder: 'Ej: Maria Rodriguez',
    type: 'text',
  },
  {
    id: 'headline',
    label: '¿Cuál es tu titular profesional?',
    placeholder: 'Ej: Desarrollador Full Stack, Ingeniero de Software Junior',
    type: 'text',
  },
  {
    id: 'passion',
    label: 'Describe brevemente tu pasión por la programación y tus objetivos.',
    placeholder: 'Ej: Me encanta resolver problemas complejos y construir aplicaciones útiles. Busco crecer en un entorno colaborativo...',
    type: 'textarea',
    info: 'AI usará esto para generar un resumen profesional para ti.'
  },
  {
    id: 'skills',
    label: 'Menciona de 3 a 5 de tus habilidades técnicas principales.',
    placeholder: 'Ej: JavaScript, React, Node.js, SQL, Git',
    type: 'text',
    info: 'Sepáralos por comas.'
  },
  {
    id: 'project',
    label: 'Describe un proyecto del que te sientas orgulloso.',
    placeholder: 'Nombre del Proyecto; Breve descripción de qué hace y por qué es interesante; Tecnologías usadas (separadas por coma)',
    type: 'textarea',
    info: 'Usa punto y coma (;) para separar el nombre, la descripción y las tecnologías. La AI mejorará la descripción.'
  },
];
