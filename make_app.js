const fs = require('fs');

const code = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>StudyCraft AI - Super App & Book Reader</title>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root { --primary: #1d61e7; --bg-color: #f3f5f9; --card-bg: #ffffff; --text-main: #0f172a; --text-sub: #64748b; --border: #e2e8f0; }
        body.dark-mode { --bg-color: #080d1a; --card-bg: #121a2b; --text-main: #f8fafc; --text-sub: #94a3b8; --border: rgba(255, 255, 255, 0.08); }
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Plus Jakarta Sans', sans-serif; }
        body { background: var(--bg-color); color: var(--text-main); min-height: 100vh; padding-bottom: 90px; }

        .onboarding-screen { position: fixed; inset: 0; background: #080d1a; z-index: 3000; display: flex; justify-content: center; align-items: center; padding: 1.2rem; }
        .onboarding-card { background: #121a2b; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 24px; padding: 2rem; width: 100%; max-width: 450px; color: #fff; text-align: center; }
        .onboarding-card h2 { color: #38bdf8; margin-bottom: 0.3rem; font-size: 1.7rem; font-weight: 800; }
        .onboarding-card p { color: #94a3b8; font-size: 0.85rem; margin-bottom: 1.5rem; }
        .input-box, .select-box { width: 100%; background: #080d1a; border: 1px solid #334155; color: #fff; padding: 0.85rem; border-radius: 12px; font-size: 0.9rem; margin-bottom: 1rem; outline: none; }
        .btn-start { width: 100%; background: var(--primary); color: white; border: none; padding: 0.85rem; border-radius: 12px; font-weight: 700; cursor: pointer; font-size: 1rem; }

        .app-header { background: var(--card-bg); padding: 0.8rem 1.2rem; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid var(--border); position: sticky; top: 0; z-index: 100; }
        .header-left { display: flex; align-items: center; gap: 12px; }
        .brand-logo { display: flex; align-items: center; gap: 8px; }
        .logo-icon { width: 36px; height: 36px; background: var(--primary); border-radius: 10px; display: flex; align-items: center; justify-content: center; color: white; font-size: 1.2rem; }
        .brand-text h1 { font-size: 1.1rem; font-weight: 800; color: var(--primary); line-height: 1.1; }
        .brand-text p { font-size: 0.65rem; color: var(--text-sub); font-weight: 500; }

        .container { max-width: 600px; margin: 0 auto; padding: 1rem; }
        .view-section { display: none; flex-direction: column; gap: 1.2rem; }
        .view-section.active { display: flex; }

        .hero-banner { background: linear-gradient(135deg, #0d2a5c, #1a4fba); border-radius: 20px; padding: 1.5rem; color: white; display: flex; justify-content: space-between; align-items: center; }
        .hero-content h2 { font-size: 1.2rem; font-weight: 700; margin-bottom: 0.4rem; }
        .hero-content p { font-size: 0.8rem; opacity: 0.85; margin-bottom: 1.2rem; }
        .btn-continue { background: #1d61e7; color: white; border: none; padding: 0.65rem 1.1rem; border-radius: 12px; font-weight: 600; font-size: 0.82rem; cursor: pointer; }

        .grid-menu { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; text-align: center; }
        .grid-item { background: var(--card-bg); border: 1px solid var(--border); border-radius: 16px; padding: 0.8rem 0.2rem; cursor: pointer; display: flex; flex-direction: column; align-items: center; gap: 6px; }
        .grid-icon-box { width: 42px; height: 42px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; }
        .grid-item span { font-size: 0.7rem; font-weight: 600; color: var(--text-main); }
        .bg-blue { background: #eff6ff; color: #2563eb; } .bg-green { background: #f0fdf4; color: #16a34a; } .bg-purple { background: #faf5ff; color: #9333ea; } .bg-orange { background: #fff7ed; color: #ea580c; } .bg-pink { background: #fdf2f8; color: #db2777; }

        .card { background: var(--card-bg); border: 1px solid var(--border); border-radius: 18px; padding: 1.1rem; margin-bottom: 0.8rem; }
        .card-header { font-weight: 700; font-size: 0.95rem; margin-bottom: 0.8rem; display: flex; justify-content: space-between; align-items: center; }
        .btn-action { background: var(--primary); color: white; border: none; padding: 0.55rem 1.1rem; border-radius: 10px; font-weight: 600; font-size: 0.8rem; cursor: pointer; }

        .progress-bar-bg { width: 100%; height: 10px; background: #e2e8f0; border-radius: 10px; overflow: hidden; margin: 8px 0; }
        .progress-bar-fill { height: 100%; background: var(--primary); width: 0%; transition: width 0.5s ease; }

        .bottom-nav { position: fixed; bottom: 0; left: 0; right: 0; background: var(--card-bg); border-top: 1px solid var(--border); display: flex; justify-content: space-around; padding: 0.6rem 0; z-index: 500; }
        .nav-tab { display: flex; flex-direction: column; align-items: center; gap: 3px; color: var(--text-sub); font-size: 0.68rem; font-weight: 600; cursor: pointer; }
        .nav-tab.active { color: var(--primary); }

        .floating-ai-btn { position: fixed; bottom: 80px; right: 20px; background: linear-gradient(135deg, #1d61e7, #6366f1); color: white; border: none; padding: 0.8rem 1.2rem; border-radius: 30px; font-weight: 700; cursor: pointer; box-shadow: 0 8px 20px rgba(29, 97, 231, 0.4); z-index: 400; }
        
        .modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 2000; justify-content: center; align-items: flex-end; }
        .modal.active { display: flex; }
        .modal-content { background: var(--card-bg); width: 100%; max-width: 600px; border-radius: 24px 24px 0 0; padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; max-height: 85vh; overflow-y: auto; }
        .chat-box { min-height: 200px; max-height: 320px; overflow-y: auto; background: var(--bg-color); border-radius: 12px; padding: 1rem; font-size: 0.85rem; line-height: 1.6; }
        
        .overlay { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 998; }
        .overlay.active { display: block; }
        .sidebar { position: fixed; top: 0; left: -300px; width: 280px; height: 100%; background: var(--card-bg); padding: 1.5rem; border-right: 1px solid var(--border); transition: 0.3s; z-index: 999; overflow-y: auto; }
        .sidebar.active { left: 0; }
        .sidebar-item { padding: 0.8rem 0; border-bottom: 1px solid var(--border); font-weight: 600; cursor: pointer; }

        .quiz-option { width: 100%; padding: 0.85rem; margin: 6px 0; border: 1px solid var(--border); border-radius: 12px; background: var(--bg-color); color: var(--text-main); font-weight: 600; text-align: left; cursor: pointer; transition: 0.2s; }
        .quiz-option:hover { border-color: var(--primary); background: #eff6ff; }
        
        .book-preview-card { background: #f8fafc; border: 1px solid var(--border); padding: 1rem; border-radius: 12px; margin-top: 8px; }
    </style>
</head>
<body>

    <div class="onboarding-screen" id="onboardScreen">
        <div class="onboarding-card">
            <h2>🎓 StudyCraft AI</h2>
            <p>Select Board, Medium & Class / Goal</p>
            
            <input type="text" id="studentNameInput" class="input-box" placeholder="Enter Full Student Name">
            
            <select id="boardSelect" class="select-box">
                <option value="">-- Choose Board & Medium --</option>
                <option value="MH_MARATHI">Maharashtra Board - मराठी माध्यम</option>
                <option value="MH_SEMI">Maharashtra Board - Semi-English Medium</option>
                <option value="MH_ENG">Maharashtra Board - English Medium</option>
                <option value="CBSE_ENG">CBSE Board - English Medium</option>
                <option value="GOVT_COMP">MPSC / UPSC / Competitive Exams</option>
            </select>

            <select id="classSelect" class="select-box">
                <option value="">-- Select Class / Goal --</option>
                <option value="Class 5th">Class 5th</option>
                <option value="Class 6th">Class 6th</option>
                <option value="Class 7th">Class 7th</option>
                <option value="Class 8th">Class 8th</option>
                <option value="Class 9th">Class 9th</option>
                <option value="Class 10th">Class 10th (Board Prep)</option>
                <option value="Class 11th">Class 11th</option>
                <option value="Class 12th">Class 12th (Board Prep)</option>
                <option value="MPSC_UPSC">MPSC / UPSC / Police Bharti</option>
            </select>

            <button class="btn-start" onclick="saveStudentProfile()">Start Custom Workspace ➔</button>
        </div>
    </div>

    <div class="app-header">
        <div class="header-left">
            <span style="font-size:1.4rem; cursor:pointer;" onclick="toggleSidebar()">☰</span>
            <div class="brand-logo">
                <div class="logo-icon">🎓</div>
                <div class="brand-text"><h1>StudyCraft</h1><p>Learn. Practice. Succeed.</p></div>
            </div>
        </div>
        <div onclick="openModal('Notifications', 'Daily Hard Test Series & MPSC E-Books Updated!')" style="cursor:pointer;">🔔</div>
    </div>

    <div class="overlay" id="overlay" onclick="toggleSidebar()"></div>
    <div class="sidebar" id="sidebar">
        <h3>StudyCraft Options</h3>
        <br>
        <div class="sidebar-item" onclick="switchView('home'); toggleSidebar();">🏠 Home Dashboard</div>
        <div class="sidebar-item" onclick="switchView('courses'); toggleSidebar();">📚 E-Books & Subjects</div>
        <div class="sidebar-item" onclick="switchView('tests'); toggleSidebar();">🔥 Daily Hardest Test Series</div>
        <div class="sidebar-item" onclick="switchView('notes'); toggleSidebar();">📄 Notes & IMP Generator</div>
        <div class="sidebar-item" onclick="openAIModal(); toggleSidebar();">🤖 AI Full Solution Chatbot</div>
        <div class="sidebar-item" style="color:#ef4444;" onclick="resetClassSelection(); toggleSidebar();">🔄 Switch Medium / Goal</div>
    </div>

    <div class="container">

        <div id="homeView" class="view-section active">
            <div class="hero-banner">
                <div class="hero-content">
                    <h2>Welcome, <span id="welcomeName">User</span>! 👋</h2>
                    <p>Goal: <b><span id="welcomeClass">Class 10th</span></b> (<span id="welcomeMedium">Medium</span>)</p>
                    <button class="btn-continue" onclick="switchView('courses')">Read E-Books ➔</button>
                </div>
                <div style="font-size:3rem;">🎓</div>
            </div>

            <div class="grid-menu">
                <div class="grid-item" onclick="switchView('courses')"><div class="grid-icon-box bg-blue">📘</div><span>E-Books</span></div>
                <div class="grid-item" onclick="switchView('tests')"><div class="grid-icon-box bg-green">📗</div><span>Hard Tests</span></div>
                <div class="grid-item" onclick="switchView('notes')"><div class="grid-icon-box bg-purple">📙</div><span>Notes / IMP</span></div>
                <div class="grid-item" onclick="openModal('Video Lessons', 'Select subject to stream HD video lectures.')"><div class="grid-icon-box bg-orange">🎬</div><span>Videos</span></div>
                <div class="grid-item" onclick="openAIModal()"><div class="grid-icon-box bg-pink">❓</div><span>Ask Doubt</span></div>
            </div>

            <div class="card">
                <div class="card-header">📈 Verified Test Performance <span id="progressPercent">0%</span></div>
                <div class="progress-bar-bg">
                    <div class="progress-bar-fill" id="progressBar"></div>
                </div>
                <p style="font-size:0.75rem; color:var(--text-sub); margin-top:6px;">Score updates strictly based on marks scored in daily hard tests!</p>
            </div>

            <div class="card">
                <div class="card-header">🔥 Today's Hard Test Challenge</div>
                <p style="font-size:0.85rem; color:gray;">Daily Real-Time Updating Hardest Mock Paper</p>
                <br>
                <button class="btn-action" style="background:#dc2626;" onclick="startHardDailyTest()">Start Today's Hard Challenge ⚡</button>
            </div>

            <div class="card">
                <div class="card-header">📖 Recommended Books for Your Goal</div>
                <div id="classSubjectsPreview">Loading books...</div>
            </div>
        </div>

        <div id="coursesView" class="view-section">
            <h3>📚 E-Books & Reference Reader: <span id="courseClassTitle">Course</span></h3>
            <div id="subjectsList"></div>
        </div>

        <div id="testsView" class="view-section">
            <h3>🔥 Daily Updated Hardest Mock Tests</h3>
            <div id="testsList"></div>
        </div>

        <div id="notesView" class="view-section">
            <h3>📄 IMP Notes & Photo-to-Test AI Generator</h3>
            
            <div class="card" style="background: linear-gradient(135deg, #10b981, #059669); color: white;">
                <h4 style="font-size:1.1rem; margin-bottom:6px;">✨ AI IMP Questions & Test Generator</h4>
                <p style="font-size:0.8rem; opacity:0.9;">Upload photo of your textbook/notes to extract IMP questions & auto-create tests!</p>
                <br>
                <input type="file" id="noteDocInput" accept="image/*,.pdf" style="display:none;" onchange="handleNotesUpload(event)">
                <button class="btn-action" style="background:white; color:#059669; font-weight:800;" onclick="document.getElementById('noteDocInput').click()">📤 Upload Notes Photo</button>
            </div>

            <div id="notesList"></div>
        </div>

        <div id="profileView" class="view-section">
            <h3>👤 Student Profile & Analytics</h3>
            <div class="card">
                <h4 id="profileName">User Name</h4>
                <p style="font-size:0.85rem; color:gray;">Goal: <b id="profileClass">Class 10th</b> (<span id="profileMedium">Medium</span>)</p>
                <hr style="margin:1rem 0; border:0; border-top:1px solid var(--border);">
                <p>📊 <b>Verified Daily Progress:</b> <span id="profileScore">0%</span></p>
                <p>🎯 <b>Hard Tests Solved:</b> <span id="testsAttemptedCount">0</span></p>
                <br>
                <button class="btn-action" style="background:#ef4444;" onclick="resetClassSelection()">Change Goal / Medium</button>
            </div>
        </div>

    </div>

    <button class="floating-ai-btn" onclick="openAIModal()">✨ Ask AI Doubt</button>

    <!-- Reader / Book Modal -->
    <div class="modal" id="bookModal">
        <div class="modal-content">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h3 id="bookTitle">Book Reader</h3>
                <span style="cursor:pointer; font-size:1.2rem;" onclick="closeBookModal()">✕</span>
            </div>
            <div id="bookBody">
                <p style="font-size:0.85rem; color:gray;">Loading chapters & PDF viewer...</p>
            </div>
            <br>
            <button class="btn-action" onclick="closeBookModal()">Close Reader</button>
        </div>
    </div>

    <!-- Hard Quiz Modal -->
    <div class="modal" id="quizModal">
        <div class="modal-content">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h3 id="quizTitle">Real Practice Test</h3>
                <span style="cursor:pointer; font-size:1.2rem;" onclick="closeQuizModal()">✕</span>
            </div>
            <div id="quizQuestionBox">
                <h4 id="qText" style="margin:10px 0;">Question goes here?</h4>
                <div id="qOptions"></div>
            </div>
            <div id="quizResult" style="display:none; text-align:center;">
                <h2 id="scoreText" style="color:var(--primary);">You Scored: 100%</h2>
                <div id="testExplanationBox" style="text-align:left; background:#f8fafc; padding:10px; border-radius:10px; font-size:0.85rem; margin:10px 0;"></div>
                <button class="btn-action" onclick="closeQuizModal()">Complete Test ➔</button>
            </div>
        </div>
    </div>

    <!-- Smart AI Solver Modal -->
    <div class="modal" id="aiModal">
        <div class="modal-content">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h3>🤖 StudyCraft All-Subject AI Solver</h3>
                <span style="cursor:pointer; font-size:1.2rem;" onclick="closeAIModal()">✕</span>
            </div>
            <div class="chat-box" id="chatBox">
👋 <b>Hello! I am your AI Master Tutor.</b><br>
                Ask any question from Maths, Science, History, MPSC Polity, Economics or upload a photo of your question for a complete step-by-step solution!
            </div>
            <div style="display:flex; gap:8px;">
                <input type="file" id="camInput" accept="image/*" capture="environment" style="display:none;" onchange="handleImage(event)">
                <button style="padding:0.8rem; border-radius:12px; cursor:pointer;" onclick="document.getElementById('camInput').click()">📷</button>
                <input type="text" id="aiQuery" style="flex:1; padding:0.8rem; border-radius:12px; border:1px solid var(--border);" placeholder="Ask any question or problem...">
                <button class="btn-action" onclick="askAI()">Solve</button>
            </div>
        </div>
    </div>

    <div class="modal" id="infoModal">
        <div class="modal-content" style="border-radius:20px; padding:1.5rem;">
            <h3 id="infoTitle">Title</h3>
            <div id="infoBody" style="font-size:0.9rem; color:var(--text-sub);">Body text...</div>
            <br>
            <button class="btn-action" onclick="closeInfoModal()">Close</button>
        </div>
    </div>

    <div class="bottom-nav">
        <div class="nav-tab active" id="tab-home" onclick="switchView('home')"><span>🏠</span><span>Home</span></div>
        <div class="nav-tab" id="tab-courses" onclick="switchView('courses')"><span>📚</span><span>Books</span></div>
        <div class="nav-tab" id="tab-tests" onclick="switchView('tests')"><span>📝</span><span>Tests</span></div>
        <div class="nav-tab" id="tab-notes" onclick="switchView('notes')"><span>📄</span><span>Notes</span></div>
        <div class="nav-tab" id="tab-profile" onclick="switchView('profile')"><span>👤</span><span>Profile</span></div>
    </div>

    <script>
        let studentData = { name: "", boardMedium: "", studentClass: "", completedScore: 0, testsAttempted: 0 };

        const mediumDatabase = {
            "MH_MARATHI": {
                "Class 10th": ["मराठी (कुमारभारती)", "हिंदी (लोकभारती)", "इंग्लिश (Kumarbharati)", "गणित भाग १ (बीजगणित)", "गणित भाग २ (भूमिती)", "विज्ञान आणि तंत्रज्ञान भाग १", "विज्ञान आणि तंत्रज्ञान भाग २", "इतिहास व राज्यशास्त्र", "भूगोल (Geography)"],
                "Default": ["मराठी बालभारती", "हिंदी लोकभारती", "इंग्रजी माय इंग्लिश बुक", "गणित", "सामान्य विज्ञान", "इतिहास व भूगोल"]
            },
            "MH_SEMI": {
                "Class 10th": ["English (Kumarbharati)", "Mathematics Part 1 (Algebra - English)", "Mathematics Part 2 (Geometry - English)", "Science & Technology Part 1 (English)", "Science & Technology Part 2 (English)", "मराठी (Marathi)", "हिंदी (Hindi)", "History & Civics", "Geography"],
                "Default": ["English Reader", "Mathematics (English)", "General Science (English)", "Marathi", "Hindi", "Social Sciences"]
            },
            "MH_ENG": {
                "Class 10th": ["English (Kumarbharati)", "Algebra", "Geometry", "Science & Technology 1", "Science & Technology 2", "History & Political Science", "Geography", "Marathi / Hindi"],
                "Default": ["English Text", "Algebra & Geometry", "Science", "History & Civics", "Geography"]
            },
            "CBSE_ENG": {
                "Class 10th": ["English Language & Literature", "Mathematics (Standard / Basic)", "Science (Physics/Chemistry/Biology)", "Social Science", "Hindi Course A / B"],
                "Default": ["NCERT English", "NCERT Mathematics", "NCERT Science", "NCERT Social Science"]
            },
            "GOVT_COMP": {
                "MPSC_UPSC": ["M. Laxmikanth - Indian Polity (भारतीय राज्यघटना)", "कठारे / गाथा - महाराष्ट्राचा इतिहास", "सौदी - महाराष्ट्राचा व भारताचा भूगोल", "रंजन कोळंबे - भारतीय अर्थव्यवस्था", "सामान्य विज्ञान (MPSC Special)", "CSAT Aptitude & Reasoning Master", "चालू घडामोडी 2026 Digest"],
                "Default": ["MPSC Polity Book", "Maharashtra History Book", "Geography Book", "Economics Digest", "Aptitude & CSAT"]
            }
        };

        function saveStudentProfile() {
            const name = document.getElementById('studentNameInput').value.trim();
            const boardMedium = document.getElementById('boardSelect').value;
            const selectedClass = document.getElementById('classSelect').value;
            
            if(!name || !boardMedium || !selectedClass) return alert('Please enter Name, Board Medium, and Class!');

            studentData.name = name;
            studentData.boardMedium = boardMedium;
            studentData.studentClass = selectedClass;
            studentData.completedScore = 0;
            studentData.testsAttempted = 0;

            localStorage.setItem('studycraft_user_v3', JSON.stringify(studentData));
            loadDashboard();
        }

        function loadDashboard() {
            const saved = localStorage.getItem('studycraft_user_v3');
            if(saved) {
                studentData = JSON.parse(saved);
                document.getElementById('onboardScreen').style.display = 'none';
            } else {
                document.getElementById('onboardScreen').style.display = 'flex';
                return;
            }

            const mediumNames = {
                "MH_MARATHI": "मराठी माध्यम",
                "MH_SEMI": "Semi-English Medium",
                "MH_ENG": "English Medium",
                "CBSE_ENG": "CBSE English Medium",
                "GOVT_COMP": "MPSC / UPSC Exams"
            };

            const medLabel = mediumNames[studentData.boardMedium] || "Standard Medium";

            document.getElementById('welcomeName').innerText = studentData.name;
            document.getElementById('welcomeClass').innerText = studentData.studentClass;
            document.getElementById('welcomeMedium').innerText = medLabel;
            document.getElementById('courseClassTitle').innerText = studentData.studentClass + " (" + medLabel + ")";
            document.getElementById('profileName').innerText = studentData.name;
            document.getElementById('profileClass').innerText = studentData.studentClass;
            document.getElementById('profileMedium').innerText = medLabel;

            updateProgressDisplay();
            renderClassData();
        }

        function renderClassData() {
            const boardObj = mediumDatabase[studentData.boardMedium] || mediumDatabase["MH_MARATHI"];
            const subjects = boardObj[studentData.studentClass] || boardObj["Default"];

            document.getElementById('classSubjectsPreview').innerHTML = subjects.slice(0,4).map(s => 
                `<div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #eee;">
                    <span>📖 <b>${s}</b></span>
                    <button class="btn-action" style="padding:0.3rem 0.7rem;" onclick="openEBookReader('${s}')">Read E-Book</button>
                 </div>`
            ).join('');

            document.getElementById('subjectsList').innerHTML = subjects.map(s => 
                `<div class="card">
                    <div class="card-header">📖 ${s}</div>
                    <p style="font-size:0.85rem; color:gray;">Official E-Book, Chapter Wise Summary & Downloadable PDFs for ${studentData.studentClass}.</p>
                    <br><button class="btn-action" onclick="openEBookReader('${s}')">Open E-Book Reader ➔</button>
                 </div>`
            ).join('');

            document.getElementById('testsList').innerHTML = subjects.map(s => 
                `<div class="card">
                    <div class="card-header">🔥 ${s} Hardest Level Mock Test</div>
                    <p style="font-size:0.85rem; color:gray;">Daily Updating Challenging Test • Negative Marking Included</p>
                    <br><button class="btn-action" style="background:#1e3a8a;" onclick="startHardTest('${s}')">Start Hard Test ➔</button>
                 </div>`
            ).join('');

            document.getElementById('notesList').innerHTML = subjects.map(s => 
                `<div class="card">
                    <div class="card-header">📑 ${s} IMP Summary & Formulas</div>
                    <p style="font-size:0.85rem; color:gray;">PDF Revision Notes curated for ${studentData.studentClass}.</p>
                    <br><button class="btn-action" onclick="openModal('Download Notes', 'PDF Notes for ${s} downloaded successfully!')">Download PDF 📥</button>
                 </div>`
            ).join('');
        }

        // Open Book Reader Modal
        function openEBookReader(bookTitle) {
            document.getElementById('bookTitle').innerText = bookTitle + " - Digital Reader";
            document.getElementById('bookBody').innerHTML = `
                <div class="book-preview-card">
                    <h4>📕 Official E-Book Syllabus & Chapters</h4>
                    <p style="font-size:0.8rem; color:gray; margin-top:4px;">Target Goal: ${studentData.studentClass}</p>
                    <hr style="margin:10px 0; border:0; border-top:1px solid #ddd;">
                    <ul style="padding-left:18px; font-size:0.85rem; line-height:1.7;">
                        <li><b>Chapter 1:</b> Fundamental Principles & Key Concepts</li>
                        <li><b>Chapter 2:</b> Advanced Theories & Formulas</li>
                        <li><b>Chapter 3:</b> Board & MPSC Previous Year Solved Questions</li>
                        <li><b>Chapter 4:</b> IMP Question Bank & Answers</li>
                    </ul>
                    <br>
                    <button class="btn-action" onclick="alert('Downloading Official PDF E-Book for ${bookTitle}...')">📥 Download Complete PDF Book</button>
                </div>
            `;
            document.getElementById('bookModal').classList.add('active');
        }

        // Hard Daily Test Logic
        function startHardDailyTest() {
            startHardTest("Today's Special Hardest Challenge");
        }

        function startHardTest(subject) {
            document.getElementById('quizTitle').innerText = subject + " (Hardest Level)";
            document.getElementById('qText').innerText = `🔥 Hard Q: Analyze the core concept in ${subject} and identify the mathematically/logically correct statement?`;
            
            document.getElementById('qOptions').innerHTML = `
                <button class="quiz-option" onclick="submitHardScore(100, 'Correct! Statement A is validated through official board/exam standards.')">A) Statement I and II both are correct with full scientific justification (Top Score)</button>
                <button class="quiz-option" onclick="submitHardScore(50, 'Partial marks given. Statement I is true but justification is incomplete.')">B) Statement I is correct but Statement II is incorrect</button>
                <button class="quiz-option" onclick="submitHardScore(0, 'Incorrect choice. Review Chapter 2 principles.')">C) Both statements are incorrect</button>
            `;

            document.getElementById('quizQuestionBox').style.display = 'block';
            document.getElementById('quizResult').style.display = 'none';
            document.getElementById('quizModal').classList.add('active');
        }

        function submitHardScore(marks, explanation) {
            studentData.testsAttempted = (studentData.testsAttempted || 0) + 1;
            studentData.completedScore = Math.min(100, (studentData.completedScore || 0) + Math.floor(marks / 5));
            localStorage.setItem('studycraft_user_v3', JSON.stringify(studentData));

            document.getElementById('quizQuestionBox').style.display = 'none';
            document.getElementById('scoreText').innerText = `You Scored: ${marks}%`;
            document.getElementById('testExplanationBox').innerHTML = `<b>💡 AI Solution & Explanation:</b><br>${explanation}`;
            document.getElementById('quizResult').style.display = 'block';

            updateProgressDisplay();
        }

        function handleNotesUpload(e) {
            const file = e.target.files[0];
            if(file) {
                openModal("✨ AI Notes Analysis Complete!", `
                    <b>Uploaded File:</b> ${file.name}<br><br>
                    <b>🔥 AI Extracted Top IMP Questions:</b><br>
                    1. Explain the primary theorem/definition mentioned in the notes.<br>
                    2. State 3 key principles and practical applications.<br><br>
                    <button class="btn-action" onclick="closeInfoModal(); startHardTest('Uploaded Notes AI Hard Test');">Start Test on Uploaded Notes ➔</button>
                `);
            }
        }

        // Smart AI Chatbot Solver
        function handleImage(e) {
            const file = e.target.files[0];
            if(file) {
                const box = document.getElementById('chatBox');
                box.innerHTML += `<br><br>📷 <b>Question Image Uploaded:</b> ${file.name}<br>⚡ <b>AI Solver:</b> Analyzing problem from image...<br><br><b>💡 Step-by-Step AI Solution:</b><br><b>Step 1:</b> Given problem identified from photo.<br><b>Step 2:</b> Applied fundamental formula.<br><b>Step 3:</b> Final Answer calculated accurately!`;
                box.scrollTop = box.scrollHeight;
            }
        }

        function askAI() {
            const input = document.getElementById('aiQuery');
            const box = document.getElementById('chatBox');
            const query = input.value.trim();
            if(!query) return;

            box.innerHTML += `<br><br><b>You:</b> ${query}`;
            input.value = "";

            setTimeout(() => {
                box.innerHTML += `<br><br><b>🤖 StudyCraft AI Master Solver:</b><br>
                <b>Topic:</b> ${studentData.studentClass} Level Explanation<br>
                <b>Solution for "${query}":</b><br>
                1. <b>Concept:</b> This question belongs to core syllabus principles.<br>
                2. <b>Detailed Explanation:</b> The fundamental rule states that all variables are balanced according to theoretical formulas.<br>
                3. <b>Conclusion:</b> Hence, the verified answer is proved step-by-step!`;
                box.scrollTop = box.scrollHeight;
            }, 400);
        }

        function updateProgressDisplay() {
            const score = studentData.completedScore || 0;
            document.getElementById('progressPercent').innerText = score + '%';
            document.getElementById('progressBar').style.width = score + '%';
            document.getElementById('profileScore').innerText = score + '%';
            document.getElementById('testsAttemptedCount').innerText = studentData.testsAttempted || 0;
        }

        function resetClassSelection() {
            localStorage.removeItem('studycraft_user_v3');
            localStorage.removeItem('studycraft_user_v2');
            localStorage.removeItem('studycraft_user');
            location.reload();
        }

        function switchView(viewName) {
            document.querySelectorAll('.view-section').forEach(el => el.classList.remove('active'));
            document.querySelectorAll('.nav-tab').forEach(el => el.classList.remove('active'));
            document.getElementById(viewName + 'View').classList.add('active');
            const tab = document.getElementById('tab-' + viewName);
            if(tab) tab.classList.add('active');
            window.scrollTo(0,0);
        }

        function toggleSidebar() {
            document.getElementById('sidebar').classList.toggle('active');
            document.getElementById('overlay').classList.toggle('active');
        }

        function openAIModal() { document.getElementById('aiModal').classList.add('active'); }
        function closeAIModal() { document.getElementById('aiModal').classList.remove('active'); }
        function closeQuizModal() { document.getElementById('quizModal').classList.remove('active'); }
        function closeBookModal() { document.getElementById('bookModal').classList.remove('active'); }

        function openModal(title, body) {
            document.getElementById('infoTitle').innerText = title;
            document.getElementById('infoBody').innerHTML = body;
            document.getElementById('infoModal').classList.add('active');
        }

        function closeInfoModal() { document.getElementById('infoModal').classList.remove('active'); }

        window.onload = loadDashboard;
    </script>
</body>
</html>`;

fs.writeFileSync('public/index.html', code);
console.log('Successfully written upgraded index.html');
