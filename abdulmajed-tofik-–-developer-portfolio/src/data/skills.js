// Editable skills catalog.
// Focus levels: 'core' | 'proficient' | 'working'
// Qualitative levels reflect genuine academic and project-based usage without fabricated percentages.

export const skillCategories = [
  {
    id: 'frontend',
    icon: 'Layout',
    skills: [
      {
        id: 'html5',
        name: 'HTML5',
        icon: 'FileCode2',
        level: 'proficient',
        noteKey: 'html5',
      },
      {
        id: 'css3',
        name: 'CSS3',
        icon: 'Palette',
        level: 'proficient',
        noteKey: 'css3',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        icon: 'Braces',
        level: 'proficient',
        noteKey: 'javascript',
      },
      {
        id: 'react',
        name: 'React.js',
        icon: 'Atom',
        level: 'core',
        noteKey: 'react',
      },
    ],
  },
  {
    id: 'backend',
    icon: 'Server',
    skills: [
      {
        id: 'php',
        name: 'PHP',
        icon: 'Code2',
        level: 'working',
        noteKey: 'php',
      },
      {
        id: 'laravel',
        name: 'Laravel',
        icon: 'Layers',
        level: 'working',
        noteKey: 'laravel',
      },
      {
        id: 'nodejs',
        name: 'Node.js',
        icon: 'Terminal',
        level: 'working',
        noteKey: 'nodejs',
      },
      {
        id: 'expressjs',
        name: 'Express.js',
        icon: 'Workflow',
        level: 'working',
        noteKey: 'expressjs',
      },
    ],
  },
  {
    id: 'database',
    icon: 'Database',
    skills: [
      {
        id: 'mysql',
        name: 'MySQL',
        icon: 'Table2',
        level: 'proficient',
        noteKey: 'mysql',
      },
      {
        id: 'firebase',
        name: 'Firebase',
        icon: 'Flame',
        level: 'working',
        noteKey: 'firebase',
      },
    ],
  },
  {
    id: 'tools',
    icon: 'Wrench',
    skills: [
      {
        id: 'git',
        name: 'Git',
        icon: 'GitBranch',
        level: 'proficient',
        noteKey: 'git',
      },
      {
        id: 'github',
        name: 'GitHub',
        icon: 'FolderGit2',
        level: 'proficient',
        noteKey: 'github',
      },
      {
        id: 'vscode',
        name: 'VS Code',
        icon: 'SquareCode',
        level: 'proficient',
        noteKey: 'vscode',
      },
      {
        id: 'postman',
        name: 'Postman',
        icon: 'Send',
        level: 'working',
        noteKey: 'postman',
      },
    ],
  },
];
