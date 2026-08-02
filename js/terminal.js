/**
 * SURYA M K - INTERACTIVE CLI TERMINAL ENGINE
 * Real-time command parsing, syntax highlighting, and interactive chips
 */

(function () {
    const input = document.getElementById('terminal-input');
    const output = document.getElementById('terminal-output');
    const chips = document.querySelectorAll('.chip-btn');
    const floatingBtn = document.getElementById('terminal-trigger-floating');
    const navBtn = document.getElementById('terminal-toggle');
    const terminalSection = document.getElementById('terminal');

    if (!input || !output) return;

    let commandHistory = [];
    let historyIndex = -1;

    const commands = {
        'help': () => `
<div class="terminal-line">Available Shell Commands:</div>
<div class="terminal-line"><span class="highlight-cmd">about</span>      - Quick bio and profile summary</div>
<div class="terminal-line"><span class="highlight-cmd">degree</span>     - B.Tech IT & SRM MCET details</div>
<div class="terminal-line"><span class="highlight-cmd">python</span>     - Python Masterclass (Udemy) certification</div>
<div class="terminal-line"><span class="highlight-cmd">cgpa</span>       - Academic performance (8.38 CGPA)</div>
<div class="terminal-line"><span class="highlight-cmd">contus</span>     - Industrial internship at Contus Tech</div>
<div class="terminal-line"><span class="highlight-cmd">skills</span>     - Full-stack web design & technical skills</div>
<div class="terminal-line"><span class="highlight-cmd">projects</span>   - Technical projects overview</div>
<div class="terminal-line"><span class="highlight-cmd">contact</span>    - Direct Email & Phone details</div>
<div class="terminal-line"><span class="highlight-cmd">clear</span>      - Clear shell prompt</div>
<div class="terminal-line"><span class="highlight-cmd">whoami</span>     - Session identity</div>
`,
        'about': () => `
<div class="terminal-line"><span class="text-cyan">[SURYA M K]</span></div>
<div class="terminal-line">Web Designer | Problem Solver | Python Master | B.Tech IT Student</div>
<div class="terminal-line">College: <strong style="color:#00f5d4;">SRM MCET</strong> (Current CGPA: <strong style="color:#ffb703;">8.38</strong>)</div>
<div class="timeline-line">Work: Former Software Engineering Intern at <strong style="color:#00f2fe;">Contus Tech</strong></div>
<div class="terminal-line">Mindset: Smart, Gentle, Passionate about clean code and efficient web apps.</div>
`,
        'degree': () => `
<div class="terminal-line">🎓 <span class="text-cyan">Academic Qualification:</span></div>
<div class="terminal-line">Degree: <strong>Bachelor of Technology in Information Technology (B.Tech IT)</strong></div>
<div class="terminal-line">Institution: <strong>SRM MCET</strong></div>
<div class="terminal-line">Current CGPA: <span style="font-size:1.1rem; color:#ffb703; font-weight:bold;">8.38 / 10.0</span></div>
<div class="terminal-line">Focus Areas: fullstack webdevelopement, Web Design, Data Structures, Problem Solving</div>
`,
        'python': () => `
<div class="terminal-line">🐍 <span class="text-yellow">Python Masterclass Certification:</span></div>
<div class="terminal-line">Platform: <strong>Udemy</strong></div>
<div class="terminal-line">Status: <strong>Masterclass Completed & Certified</strong></div>
<div class="terminal-line">Key Skills: Python 3, Object-Oriented Programming, Scripting, Data Structures</div>
`,
        'cgpa': () => `
<div class="terminal-line">🌟 <span class="text-cyan">Academic Performance:</span></div>
<div class="terminal-line">Current CGPA: <span style="font-size:1.2rem; color:#ffb703; font-weight:bold;">8.38 / 10.0</span></div>
<div class="terminal-line">Degree: B.Tech IT @ SRM MCET</div>
`,
        'contus': () => `
<div class="terminal-line">💼 <span class="text-cyan">Contus Tech Internship:</span></div>
<div class="terminal-line">Role: <strong>full stack developement  Intern</strong></div>
<div class="terminal-line">Company: <strong>Contus Tech</strong></div>
<div class="terminal-line">Key Highlights: Full-stack Web Development, API Integration, Agile Collaboration</div>
`,
        'skills': () => `
<div class="terminal-line">⚡ <span class="text-cyan">Technical Stack:</span></div>
<div class="terminal-line">Languages:   Python 3 (Masterclass Certified), HTML5, CSS3, JavaScript (ES6+)</div>
<div class="terminal-line">Web Design:  Responsive UI, Glassmorphism, Flexbox/Grid, Clean Code</div>
<div class="terminal-line">Frontend:    React.js, Web APIs, DOM Manipulation</div>
<div class="terminal-line">Backend:     Node.js, Express.js, REST APIs, WebSockets</div>
<div class="terminal-line">Tools:       Git, GitHub, Vercel, VS Code</div>
`,
        'projects': () => `
<div class="terminal-line">🚀 <span class="text-cyan">Featured Projects:</span></div>
<div class="terminal-line">1. <strong>PyEngine Core Toolkit</strong> [Python 3 + Automation]</div>
<div class="terminal-line">2. <strong>B.Tech IT Academic Hub</strong> [SRM MCET Analytics & Web Design]</div>
<div class="terminal-line">3. <strong>StreamChat Live Sync</strong> [Node.js + WebSockets (Contus Tech Inspired)]</div>
`,
        'contact': () => `
<div class="terminal-line">📫 <span class="text-cyan">Contact SURYA M K:</span></div>
<div class="terminal-line">Email: <a href="mailto:suryamk2007@gmail.com" style="color:#00f2fe;">suryamk2007@gmail.com</a></div>
<div class="terminal-line">Phone: <a href="tel:7904523099" style="color:#00f5d4;">+91 7904523099</a></div>
<div class="terminal-line">College: SRM MCET (B.Tech IT)</div>
`,
        'whoami': () => `
<div class="terminal-line">Identity: <span class="text-cyan">Guest Visitor / Recruiter</span></div>
<div class="terminal-line">Target Profile: SURYA M K (Web Designer, Python Master, B.Tech IT)</div>
`,
        'clear': () => {
            output.innerHTML = '';
            return null;
        }
    };

    function executeCommand(cmdStr) {
        const cleanCmd = cmdStr.trim().toLowerCase();
        if (!cleanCmd) return;

        const cmdLine = document.createElement('div');
        cmdLine.className = 'terminal-line';
        cmdLine.innerHTML = `<span class="terminal-prompt">surya@srm-mcet:~$</span> ${escapeHTML(cmdStr)}`;
        output.appendChild(cmdLine);

        if (commands[cleanCmd]) {
            const res = commands[cleanCmd]();
            if (res !== null) {
                const resDiv = document.createElement('div');
                resDiv.innerHTML = res;
                output.appendChild(resDiv);
            }
        } else {
            const errDiv = document.createElement('div');
            errDiv.className = 'terminal-line';
            errDiv.innerHTML = `<span style="color:#ff2a6d;">zsh: command not found: ${escapeHTML(cleanCmd)}</span>. Type <span class="highlight-cmd">help</span> for command list.`;
            output.appendChild(errDiv);
        }

        const body = document.getElementById('terminal-body');
        body.scrollTop = body.scrollHeight;
    }

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                "'": '&#39;',
                '"': '&quot;'
            }[tag] || tag)
        );
    }

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            const val = input.value;
            if (val) {
                commandHistory.push(val);
                historyIndex = commandHistory.length;
                executeCommand(val);
                input.value = '';
            }
        } else if (e.key === 'ArrowUp') {
            if (historyIndex > 0) {
                historyIndex--;
                input.value = commandHistory[historyIndex];
            }
        } else if (e.key === 'ArrowDown') {
            if (historyIndex < commandHistory.length - 1) {
                historyIndex++;
                input.value = commandHistory[historyIndex];
            } else {
                historyIndex = commandHistory.length;
                input.value = '';
            }
        }
    });

    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            const cmd = chip.getAttribute('data-cmd');
            executeCommand(cmd);
        });
    });

    if (floatingBtn) {
        floatingBtn.addEventListener('click', () => {
            terminalSection.scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => input.focus(), 600);
        });
    }

    if (navBtn) {
        navBtn.addEventListener('click', () => {
            terminalSection.scrollIntoView({ behavior: 'smooth' });
            setTimeout(() => input.focus(), 600);
        });
    }
})();
