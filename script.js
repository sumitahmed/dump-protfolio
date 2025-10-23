const input = document.getElementById('input');
const history = document.getElementById('history');
const terminal = document.getElementById('terminal');
const suggestions = document.getElementById('suggestions');

let commandHistory = [];
let historyIndex = -1;

// User data from resume
const userData = {
    name: "Sk Sumit Ahmed",
    role: "Full Stack Developer & ECE Student",
    location: "Barrackpore, India",
    email: "sksumitahmed007@gmail.com",
    phone: "+91 8910252234",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    education: [
        {
            institution: "RCC Institute of Information Technology",
            degree: "B.Tech in Electronics and Communication Engineering",
            period: "2023 - 2027"
        },
        {
            institution: "Barrackpore Govt. High School",
            degree: "Class XII, WBCHSE",
            period: "2021 - 2023"
        }
    ],
    skills: {
        languages: ["C", "C++", "Java", "JavaScript", "Python"],
        frontend: ["React.js", "Next.js", "HTML", "CSS", "JavaScript"],
        backend: ["Node.js", "Express.js", "FastAPI", "MongoDB", "Mongoose"],
        tools: ["VS Code", "Vim", "NeoVim", "Cursor", "PyCharm", "Git"],
        other: ["Linux", "Windows", "After Effects", "Problem Solving"]
    },
    projects: [
        {
            name: "AgriSenseAI",
            description: "Intelligent agriculture platform with full-stack implementation. Built complete frontend, backend, and database integration with ML models.",
            tech: ["HTML/CSS", "JavaScript", "Node.js", "FastAPI", "MongoDB"]
        },
        {
            name: "NyaySarthi",
            description: "AI-powered legal chatbot interface providing judiciary assistance with responsive UI/UX.",
            tech: ["HTML", "CSS", "JavaScript"]
        }
    ],
    achievements: [
        "Smart India Hackathon 2025 Finalist (College Round)",
        "Java Certification - GeeksforGeeks"
    ]
};

const commands = {
    help: () => {
        return `
<span class="section-title">Available Commands:</span>

<span class="highlight">about</span>       - Learn about me
<span class="highlight">education</span>   - View my education background
<span class="highlight">skills</span>      - Check out my technical skills
<span class="highlight">projects</span>    - See my projects
<span class="highlight">achievements</span> - View achievements and certifications
<span class="highlight">contact</span>     - Get my contact information
<span class="highlight">resume</span>      - Download my resume
<span class="highlight">social</span>      - View my social media links
<span class="highlight">clear</span>       - Clear the terminal
<span class="highlight">help</span>        - Show this help message

<span class="info">Tip: Press Tab for autocomplete suggestions</span>
        `;
    },

    about: () => {
        return `
<span class="section-title">About Me</span>

Hi! I'm <span class="highlight">${userData.name}</span>, a ${userData.role}.

I'm passionate about creating innovative web solutions and exploring new technologies.
Currently pursuing B.Tech in Electronics and Communication Engineering at RCC Institute 
of Information Technology.

<span class="info">Career Objective:</span>
Aspiring full-stack developer and cybersecurity enthusiast, exploring DevOps and other 
tech fields. I aim to continuously upskill, build impactful projects, and grow as a 
versatile technologist contributing to innovative solutions.

<span class="highlight">Location:</span> ${userData.location}
        `;
    },

    education: () => {
        let output = '<span class="section-title">Education</span>\n\n';
        userData.education.forEach(edu => {
            output += `<div class="grid-item">
<span class="highlight">${edu.institution}</span>
${edu.degree}
<span class="info">${edu.period}</span>
</div>\n`;
        });
        return output;
    },

    skills: () => {
        return `
<span class="section-title">Technical Skills</span>

<span class="highlight">Languages:</span>
${userData.skills.languages.map(s => `  ▸ ${s}`).join('\n')}

<span class="highlight">Frontend:</span>
${userData.skills.frontend.map(s => `  ▸ ${s}`).join('\n')}

<span class="highlight">Backend & Database:</span>
${userData.skills.backend.map(s => `  ▸ ${s}`).join('\n')}

<span class="highlight">Tools & IDEs:</span>
${userData.skills.tools.map(s => `  ▸ ${s}`).join('\n')}

<span class="highlight">Additional Skills:</span>
${userData.skills.other.map(s => `  ▸ ${s}`).join('\n')}
        `;
    },

    projects: () => {
        let output = '<span class="section-title">Featured Projects</span>\n\n';
        userData.projects.forEach(project => {
            output += `<div class="grid-item">
<span class="highlight">${project.name}</span>
${project.description}

<span class="info">Tech Stack:</span> ${project.tech.join(', ')}
</div>\n`;
        });
        return output;
    },

    achievements: () => {
        let output = '<span class="section-title">Achievements & Certifications</span>\n\n';
        userData.achievements.forEach(achievement => {
            output += `<span class="list-item">${achievement}</span>\n`;
        });
        return output;
    },

    contact: () => {
        return `
<span class="section-title">Contact Information</span>

<span class="highlight">Email:</span>    ${userData.email}
<span class="highlight">Phone:</span>    ${userData.phone}
<span class="highlight">Location:</span> ${userData.location}

<span class="info">Feel free to reach out! I'm always open to discussing new projects and opportunities.</span>
        `;
    },

    social: () => {
        return `
<span class="section-title">Social Links</span>

<span class="highlight">GitHub:</span>   <a href="${userData.github}" target="_blank" class="link">${userData.github}</a>
<span class="highlight">LinkedIn:</span> <a href="${userData.linkedin}" target="_blank" class="link">${userData.linkedin}</a>
<span class="highlight">Email:</span>    <a href="mailto:${userData.email}" class="link">${userData.email}</a>
        `;
    },

    resume: () => {
        return `
<span class="section-title">Resume</span>

<span class="info">Opening resume...</span>
You can download my resume or view it online.

<span class="highlight">→ Add your resume link here</span>
        `;
    },

    clear: () => {
        history.innerHTML = '';
        return '';
    },

    banner: () => {
        return `
<pre class="ascii-art">
  ____                        _ _     
 / ___| _   _ _ __ ___  _ __ (_) |_   
 \___ \\| | | | '_ \` _ \\| '_ \\| | __|  
  ___) | |_| | | | | | | | | | | |_   
 |____/ \\__,_|_| |_| |_|_| |_|_|\\__|  
                                      
Welcome to my terminal portfolio!
</pre>

<span class="info">Type <span class="highlight">'help'</span> to see available commands.</span>
        `;
    }
};

// Handle input
input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const command = input.value.trim().toLowerCase();
        
        if (command) {
            commandHistory.push(command);
            historyIndex = commandHistory.length;
            
            addToHistory(command);
            executeCommand(command);
        }
        
        input.value = '';
        suggestions.classList.remove('show');
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex > 0) {
            historyIndex--;
            input.value = commandHistory[historyIndex];
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            input.value = commandHistory[historyIndex];
        } else {
            historyIndex = commandHistory.length;
            input.value = '';
        }
    } else if (e.key === 'Tab') {
        e.preventDefault();
        const partial = input.value.toLowerCase();
        const matches = Object.keys(commands).filter(cmd => cmd.startsWith(partial));
        
        if (matches.length === 1) {
            input.value = matches[0];
        } else if (matches.length > 1) {
            showSuggestions(matches);
        }
    }
});

// Show autocomplete suggestions
input.addEventListener('input', (e) => {
    const partial = input.value.toLowerCase();
    
    if (partial) {
        const matches = Object.keys(commands).filter(cmd => cmd.startsWith(partial));
        if (matches.length > 0) {
            showSuggestions(matches);
        } else {
            suggestions.classList.remove('show');
        }
    } else {
        suggestions.classList.remove('show');
    }
});

function showSuggestions(matches) {
    suggestions.innerHTML = matches.map(cmd => 
        `<span class="suggestion-item">${cmd}</span>`
    ).join('');
    suggestions.classList.add('show');
}

function addToHistory(command) {
    const commandLine = document.createElement('div');
    commandLine.className = 'command-line';
    commandLine.innerHTML = `<span class="prompt">visitor@sumit:~$</span> <span class="command">${command}</span>`;
    history.appendChild(commandLine);
}

function executeCommand(command) {
    const output = document.createElement('div');
    output.className = 'command-output';
    
    if (commands[command]) {
        output.innerHTML = commands[command]();
    } else {
        output.innerHTML = `<span class="error">Command not found: ${command}</span>\n<span class="info">Type 'help' to see available commands.</span>`;
    }
    
    history.appendChild(output);
    terminal.scrollTop = terminal.scrollHeight;
}

// Keep input focused
terminal.addEventListener('click', () => {
    input.focus();
});

// Focus input on load
window.addEventListener('load', () => {
    input.focus();
});
