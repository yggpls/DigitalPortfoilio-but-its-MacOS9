let topZ = 100;

const content = {
  welcome: {
    t: "Welcome.txt",
    w: 450, h: 300,
    c: `<h2>Welcome!</h2>
        <p>This is Arjun's portfolio. It may seem a little unusual, designed like a vintage operating system, but it will be easy to navigate once you get the basics.</p>
        <p><b>Instructions:</b><br>
        - <b>Double-click</b> icons inside windows to open them.<br>
        - Drag the <b>title bars</b> to move windows around.<br>
        - Use the <b>bottom-right corner</b> to resize windows.<br>
        - Click the top-left square to close a window.</p>
        <p>Explore the "Portfolio" folder to see my work, bio, and resume!</p>
        <p>(Also I am aware that the windows open in wierd locations, this seems to be based on screen size and I cannot really work around it, so it's customized to work with Chromebook screens.)</p>`
  },
  portfolio_finder: {
    t: "Portfolio",
    w: 420, h: 250,
    isPortfolio: true
  },
  about: {
    t: "About_Arjun_Bandla.pdf",
    w: 550, h: 350,
    c: `<div class="profile-img"><img src="me.png" onerror="this.style.display='none'"></div>
        <h2>Arjun Bandla</h2>
        <p>In this current age, the rapidly evolving, and highly prevalent, world of technology inspires me to pursue a career in the field of Computer Science. My interest in this field began the first time I used a computer and wondered how the software and code controlled the physical hardware. To work towards my goal of working in this industry, I have begun building a strong foundation in mathematics by beginning high school in Pre Calculus.  I am inspired to understand the "why" behind how things work, especially with computers, and aim to eventually earn some sort of qualification or degree in Computer Science to build upon my current knowledge.</p> <p>I am a person who values persistence and endurance, which I demonstrate through my dedication to hobbies such as biking and track and field. These activities have taught me how to stay focused on a goal even when a task becomes physically or mentally challenging. For example, when I worked on my MIT App Inventor 1.2.5 project, I encountered several bugs that prevented the application from running correctly. Instead of giving up, I spent time troubleshooting each error and completely reprogramming it until the project was successful. This experience demonstrates problem-solving skills and the patience and perseverance necessary to handle complex assignments in a professional environment.</p> <p>Beyond my technical interests, I am committed to growing as a leader and a communicator within my community. I am currently looking for volunteer opportunities out of my own personal interest, in Dublin, CA, especially at a place such as the city library, where I can work with others and improve my social and collaborative skills while being in a comfortable environment. Whether I am biking, running, or participating in a school track meet, I always try to put in my best effort and learn something new from those around me or to at least have a good time and the best of what I get. I am enthusiastic to continue developing my skills over the next four years of High school. </p>
        <p><b>Contact: schooltesting899@gmail.com</b></p>`
  },
  finder: {
    t: "Projects",
    w: 400, h: 250,
    isFinder: true 
  },
  projects1: {
    t: "Project1.txt",
    w: 500, h: 500,
    c: `<h2>MIT App Inventor 1.2.5</h2>
        <p>For this project I decided to remake most of Cookie Clicker, an idle clicker game, starting by adding in a stats menu, a Big Central Cookie to gain cookies, as well as the original “Buildings” in the game. To further match the original game, I used the exact costs, as well as how many “Cookies per Second” you gain from them, as well as using the precise formula used to scale building prices. I also created a device based save/export system allowing for players to play again without losing progress. This project allowed me to utilize global variables and local variables to define formulas and modify stats to show live changes and updates to your save file, as well as math functions to allow these updates to occur correctly, and utilized device based saving with TinyDB to allow for multiple play sessions, finishing off with a complete and functional project.</p>
        <a href="https://drive.google.com/file/d/1ixedGmdihFDFjdz_gvowuOUWjgzoGden/view" target="_blank" class="project-link">View Project Info</a>
        <div class="project-screenshot"><img src="icon3.png" onerror="this.parentElement.innerHTML='[icon3.png Missing]'"></div>`
  },
  projects2: {
    t: "Project2.txt",
    w: 500, h: 450,
    c: `<h2>Fashion Blog HTML Project</h2>
        <p>This porject utilizes basic HTML functions to create a functional and efficient website for a fashion blog.</p>
        <a href="https://docs.google.com/document/d/1UyXOoPCIJsuEkP-AzK2yV1IFl516b4OT5fBW4xywGMU/edit?usp=drive_link" target="_blank" class="project-link">View Project Info</a>
        <div class="project-screenshot"><img src="icon4.png" onerror="this.parentElement.innerHTML='[icon4.png Missing]'"></div>`
  },
  resume: {
    t: "Resume.pdf",
    w: 350, h: 300,
    c: `<h2>Resume</h2>
        <p>As I move into the future I want to pursue a career in Computer Science that allows me to work collaboratively with others, more towards software than hardware. I have attended Emerald High School for one year in Dublin California. I am interested in going to colleges in California such as UC Berkley, for programs such that focus on tech software or biological science, that being one of my other interests. As of now I have no volunteering experiences, but plan to begin volunteering or working during the summer before sophomore year. As per skills, I have full proficiency in one language other than English, and I have good knowledge of HTML and Python, and have fairly advanced math skills, but no official certification to any of the following.</p>`
  }
};

function createWindow(id) {
  const data = content[id];
  if (!data) return;

  const win = document.createElement('div');
  win.className = 'mac-window';
  win.style.width = data.w + 'px';
  win.style.height = data.h + 'px';
  win.style.left = (60 + (topZ - 100) * 20) + 'px';
  win.style.top = (60 + (topZ - 100) * 20) + 'px';
  win.style.zIndex = ++topZ;

  let bodyHTML = "";
  if (data.isPortfolio) {
    bodyHTML = `
      <div class="file-icon" style="left: 20px; top: 20px;" ondblclick="createWindow('about')">
        <div class="text-file-draw"></div>
        <span>About Me</span>
      </div>
      <div class="file-icon" style="left: 120px; top: 20px;" ondblclick="createWindow('resume')">
        <div class="text-file-draw"></div>
        <span>Resume</span>
      </div>
      <div class="file-icon" style="left: 220px; top: 20px;" ondblclick="createWindow('finder')">
        <div class="folder-draw"></div>
        <span>Projects</span>
      </div>`;
  } else if (data.isFinder) {
    bodyHTML = `
      <div class="file-icon" style="left: 20px; top: 20px;" ondblclick="createWindow('projects1')">
        <div class="text-file-draw"></div>
        <span>Project1.txt</span>
      </div>
      <div class="file-icon" style="left: 120px; top: 20px;" ondblclick="createWindow('projects2')">
        <div class="text-file-draw"></div>
        <span>Project2.txt</span>
      </div>`;
  } else {
    bodyHTML = data.c;
  }

  win.innerHTML = `
    <div class="title-bar">
      <div class="close-btn" onclick="this.closest('.mac-window').remove()"></div>
      <div class="lines"></div>
      <div class="win-title">${data.t}</div>
      <div class="lines"></div>
    </div>
    <div class="content-area">${bodyHTML}</div>
    <div class="resizer"></div>
  `;

  document.getElementById('stage').appendChild(win);
  attachDraggable(win, win.querySelector('.title-bar'), false);

  if (data.isFinder || data.isPortfolio) {
    const files = win.querySelectorAll('.file-icon');
    files.forEach(file => attachDraggable(file, file, true));
  }

  makeResizable(win);
  win.onmousedown = () => { win.style.zIndex = ++topZ; };
}

function attachDraggable(element, handle, isFile) {
  handle.onmousedown = (e) => {
    if (e.target.classList.contains('close-btn')) return;
    if (isFile) e.stopPropagation();

    let startX = e.clientX - element.offsetLeft;
    let startY = e.clientY - element.offsetTop;

    document.onmousemove = (ev) => {
      element.style.left = (ev.clientX - startX) + 'px';
      element.style.top = (ev.clientY - startY) + 'px';
    };

    document.onmouseup = () => {
      document.onmousemove = null;
    };
  };
}

function makeResizable(win) {
  const resizer = win.querySelector('.resizer');
  resizer.onmousedown = (e) => {
    e.stopPropagation();
    let startW = win.offsetWidth;
    let startH = win.offsetHeight;
    let startX = e.clientX;
    let startY = e.clientY;
    document.onmousemove = (ev) => {
      win.style.width = (startW + (ev.clientX - startX)) + 'px';
      win.style.height = (startH + (ev.clientY - startY)) + 'px';
    };
    document.onmouseup = () => { document.onmousemove = null; };
  };
}

function updateClock() {
  const d = new Date();
  const clk = document.getElementById('clk');
  if (clk) clk.innerText = d.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
}

window.onload = () => {
  setInterval(updateClock, 1000);
  updateClock();
  createWindow('welcome');
};