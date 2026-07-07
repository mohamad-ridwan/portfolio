import React from 'react';
import './Skills.scss';

const dataSkillText = [
    'HTML', 'CSS', 'JavaScript', 'TypeScript', 'Angular', 'OOP', 'Component-Based Architecture', 'State Management', 'Code Splitting', 'MVC or MVVM', 'Agile/Scrum', 'Jira', 'Confluence', 'Unit Testing', 'Technical Documentation', 'RxJS', 'NgRx Store', 'NgRx Effects','React', 'Vue.js',
    'React Native', 'React Navigation', 'Expo', 'Next.js', 'Vite',
    'Redux Toolkit', 'Zustand', 'Axios', 'Socket.IO', 'GraphQL',
    'Firebase', 'Node.js', 'Express.js', 'MongoDB', 'Redis',
    'Tailwind CSS', 'Sass', 'Material Tailwind', 'Flowbite',
    'Bootstrap', 'Material UI', 'GitHub', 'Android Studio',
    'Figma', 'Postman', 'EmailJS', 'Chart.js', 'Micro Front-End', 'Module Federation', 'Domain-Driven Design (DDD)', 'Webpack', 'Progressive Web Applications (PWAs)', 'Responsive Web Design', 'Shadcn', 'fast work', 'Collaborative Work'
];

function NewSkills() {
    return (
        <ul className="column-list-skills-text">
            {dataSkillText.map((skill, index) => (
                <li key={index} className="list-skills-text">
                    {skill}
                </li>
            ))}
        </ul>
    );
}

export default NewSkills;
