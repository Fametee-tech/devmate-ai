
import { useState, useEffect } from 'react';
import './App.css';

// COMPONENT 1: Navigation bar
function Navbar() {
  return (
    <nav className="navbar">
      <h2>DevMate<span> AI</span></h2>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#assistant">AI Assistant</a>
        <a href="#features">Features</a>
      </div>

      <button className="nav-button">Get Started</button>
    </nav>
  );
}

// COMPONENT 2: Hero section
function Hero() {
  return (
    <section className="hero" id="home">
      <p className="tagline">YOUR SMART FRONTEND PARTNER</p>

      <h1>
        Build Better Websites
        <br />
        With <span>Artificial Intelligence.</span>
      </h1>

      <p>
        Your personal AI frontend assistant.
        Generate ideas, explore code and improve
        your development skills.
      </p>

      <a href="#assistant" className="hero-button">
        Try AI Assistant →
      </a>
    </section>
  );
}

// COMPONENT 3: AI Assistant
function AIAssistant() {
  const [prompt, setPrompt] = useState('');
  const [technology, setTechnology] = useState('React');
  const [response, setResponse] = useState('');

  function generateResponse() {
    if (!prompt.trim()) {
      setResponse('Please enter a frontend development request.');
      return;
    }

    setResponse(
      `Your ${technology} request: "${prompt}". 
      Start by breaking this task into smaller components.
      Use clear component names, reusable code and responsive CSS.
      This is a demonstration response, not a live AI-generated answer.`
    );
  }

  return (
    <section className="assistant" id="assistant">
      <p className="tagline">AI DEVELOPMENT TOOL</p>
      <h2>What do you want to build?</h2>

      <textarea
        placeholder="Example: Create a responsive login page..."
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
      />

      <select
        value={technology}
        onChange={(e) => setTechnology(e.target.value)}
      >
        <option>React</option>
        <option>HTML</option>
        <option>CSS</option>
        <option>JavaScript</option>
        <option>Bootstrap</option>
      </select>

      <button onClick={generateResponse}>
        Generate Response →
      </button>

      {response && (
        <div className="response">
          <h3>Assistant Response</h3>
          <p>{response}</p>
        </div>
      )}
    </section>
  );
}

// COMPONENT 4: PERSONALIZATION

function Personalization() {
  // Load previously saved preferences
  const [name, setName] = useState(
    () => localStorage.getItem('devmateName') || ''
  );

  const [level, setLevel] = useState(
    () => localStorage.getItem('devmateLevel') || 'Beginner'
  );

  const [topic, setTopic] = useState(
    () => localStorage.getItem('devmateTopic') || 'HTML & CSS'
  );

  // Save preferences whenever they change
  useEffect(() => {
    localStorage.setItem('devmateName', name);
    localStorage.setItem('devmateLevel', level);
    localStorage.setItem('devmateTopic', topic);
  }, [name, level, topic]);

  return (
    <section className="personalization">
      <p className="tagline">YOUR PERSONAL LEARNING SPACE</p>

      <h2>
        {name.trim()
          ? `Welcome, ${name}! 👋`
          : 'Welcome to DevMate AI! 👋'}
      </h2>

      <p>Let's personalize your learning experience.</p>

      <input
        type="text"
        placeholder="Enter your name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <select
        value={level}
        onChange={(e) => setLevel(e.target.value)}
      >
        <option>Beginner</option>
        <option>Intermediate</option>
        <option>Advanced</option>
      </select>

      <select
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
      >
        <option>HTML & CSS</option>
        <option>JavaScript</option>
        <option>React</option>
        <option>Bootstrap</option>
      </select>

      <div className="personalized-message">
        <h3>Your learning profile</h3>
        <p>Experience: {level}</p>
        <p>Learning focus: {topic}</p>
        <p>
          {name.trim()
            ? `${name}, your learning journey starts here!`
            : 'Enter your name to get started.'}
        </p>
      </div>
    </section>
  );
}

// COMPONENT 4: Feature card
function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card">
      <span className="feature-icon">{icon}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
}

// MAIN APPLICATION
function App() {
  return (
    <>
      <Navbar />
<Hero />
<Personalization />
<AIAssistant />
<LearningResources />

      <section className="features" id="features">
        <p className="tagline">WHY DEVMATE AI?</p>
        <h2>Tools to help you develop</h2>

        <div className="feature-container">
          <FeatureCard
            icon="💻"
            title="Code Assistance"
            description="Get guidance with HTML, CSS, JavaScript and React."
          />

          <FeatureCard
            icon="⚡"
            title="Faster Development"
            description="Use AI-assisted ideas to speed up your workflow."
          />

          <FeatureCard
            icon="🎯"
            title="Learn and Improve"
            description="Understand frontend concepts through practical examples."
          />
        </div>
      </section>

      <footer>
        <p>© 2026 DevMate AI. Built with React.</p>
      </footer>
    </>
  );
}

// COMPONENT 6: AI-GENERATED LEARNING RESOURCES
function LearningResources() {
  const resources = [
    {
      icon: '🌐',
      title: 'HTML & CSS Fundamentals',
      description:
        'Learn how to structure web pages with HTML and style them with CSS.',
      lesson:
        'HTML provides the structure of a webpage, while CSS controls its appearance, layout, colours and responsiveness.'
    },
    {
      icon: '⚡',
      title: 'JavaScript Programming',
      description:
        'Understand variables, functions, events and interactive websites.',
      lesson:
        'JavaScript makes websites interactive. It allows developers to respond to user actions, manipulate webpage content and work with data.'
    },
    {
      icon: '⚛️',
      title: 'React Development',
      description:
        'Explore reusable components, props and state management.',
      lesson:
        'React is a JavaScript library for building user interfaces. Components help developers divide applications into reusable pieces. State manages changing data within components.'
    }
  ];

  return (
    <section className="resources" id="resources">
      <p className="tagline">LEARN WITH DEVMATE AI</p>

      <h2>Explore Frontend Development</h2>

      <p className="resources-intro">
        Build your knowledge with these educational resources.
      </p>

      <div className="resource-container">
        {resources.map((resource, index) => (
          <div className="resource-card" key={index}>
            <span className="resource-icon">
              {resource.icon}
            </span>

            <h3>{resource.title}</h3>

            <p>{resource.description}</p>

            <details>
              <summary>Explore Lesson</summary>
              <p className="lesson-content">
                {resource.lesson}
              </p>
            </details>
          </div>
        ))}
      </div>
    </section>
  );
}

export default App;
