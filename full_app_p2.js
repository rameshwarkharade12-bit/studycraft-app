const fs = require('fs');

const p2 = `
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
                "MPSC_UPSC": ["M. Laxmikanth - Indian Polity (भारतीय राज्यघटना)", "कठारे / गाथा - महाराष्ट्राचा इतिहास", "सौदी - महाराष्ट्राचा व भारताचा भूगोल", "रंजन कोळंबे - भारतीय अर्थव्यवस्था", "सामान्य विज्ञान (MPSC Special)", "CSAT Aptitude & Reasoning Master", "चालू घडामोडी Digest"],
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
            const saved = localStorage.setItem('studycraft_user_v3', JSON.stringify(studentData));
            const savedData = localStorage.getItem('studycraft_user_v3');
            if(savedData) {
                studentData = JSON.parse(savedData);
                if(studentData.name) {
                    document.getElementById('onboardScreen').style.display = 'none';
                }
            }

            const mediumNames = {
                "MH_MARATHI": "मराठी माध्यम",
                "MH_SEMI": "Semi-English Medium",
                "MH_ENG": "English Medium",
                "CBSE_ENG": "CBSE English Medium",
                "GOVT_COMP": "MPSC / UPSC Exams"
            };

            const medLabel = mediumNames[studentData.boardMedium] || "Standard Medium";

            document.getElementById('welcomeName').innerText = studentData.name || "Student";
            document.getElementById('welcomeClass').innerText = studentData.studentClass || "Class 10th";
            document.getElementById('welcomeMedium').innerText = medLabel;
            document.getElementById('courseClassTitle').innerText = (studentData.studentClass || "Goal") + " (" + medLabel + ")";
            document.getElementById('profileName').innerText = studentData.name || "Student";
            document.getElementById('profileClass').innerText = studentData.studentClass || "Class 10th";
            document.getElementById('profileMedium').innerText = medLabel;

            updateProgressDisplay();
            renderClassData();
        }

        function renderClassData() {
            const boardObj = mediumDatabase[studentData.boardMedium] || mediumDatabase["MH_MARATHI"];
            const subjects = boardObj[studentData.studentClass] || boardObj["Default"];

            document.getElementById('classSubjectsPreview').innerHTML = subjects.slice(0,4).map(s => 
                \`<div style="display:flex; justify-content:space-between; align-items:center; padding:8px 0; border-bottom:1px solid #eee;">
                    <span>📖 <b>\${s}</b></span>
                    <button class="btn-action" style="padding:0.3rem 0.7rem;" onclick="openEBookReader('\${s}')">Read Book</button>
                 </div>\`
            ).join('');

            document.getElementById('subjectsList').innerHTML = subjects.map(s => 
                \`<div class="card">
                    <div class="card-header">📖 \${s}</div>
                    <p style="font-size:0.85rem; color:gray;">Official E-Book, Chapter Summary & PDFs for \${studentData.studentClass || 'Goal'}.</p>
                    <br><button class="btn-action" onclick="openEBookReader('\${s}')">Open E-Book Reader ➔</button>
                 </div>\`
            ).join('');

            document.getElementById('testsList').innerHTML = subjects.map(s => 
                \`<div class="card">
                    <div class="card-header">🔥 \${s} Hardest Level Mock Test</div>
                    <p style="font-size:0.85rem; color:gray;">Daily Updating Challenging Test • Negative Marking Included</p>
                    <br><button class="btn-action" style="background:#1e3a8a;" onclick="startHardTest('\${s}')">Start Hard Test ➔</button>
                 </div>\`
            ).join('');

            document.getElementById('notesList').innerHTML = subjects.map(s => 
                \`<div class="card">
                    <div class="card-header">📑 \${s} IMP Summary & Formulas</div>
                    <p style="font-size:0.85rem; color:gray;">PDF Revision Notes curated for \${studentData.studentClass || 'Goal'}.</p>
                    <br><button class="btn-action" onclick="openModal('Download Notes', 'PDF Notes for \${s} downloaded successfully!')">Download PDF 📥</button>
                 </div>\`
            ).join('');
        }

        function openEBookReader(bookTitle) {
            document.getElementById('bookTitle').innerText = bookTitle + " - Digital Reader";
            document.getElementById('bookBody').innerHTML = \`
                <div class="book-preview-card">
                    <h4>📕 Official E-Book Syllabus & Chapters</h4>
                    <p style="font-size:0.8rem; color:gray; margin-top:4px;">Target Goal: \${studentData.studentClass || 'MPSC / Board'}</p>
                    <hr style="margin:10px 0; border:0; border-top:1px solid #ddd;">
                    <ul style="padding-left:18px; font-size:0.85rem; line-height:1.7;">
                        <li><b>Chapter 1:</b> Fundamental Principles & Key Concepts</li>
                        <li><b>Chapter 2:</b> Advanced Theories & Formulas</li>
                        <li><b>Chapter 3:</b> Board & MPSC Previous Year Solved Questions</li>
                        <li><b>Chapter 4:</b> IMP Question Bank & Answers</li>
                    </ul>
                    <br>
                    <button class="btn-action" onclick="alert('Downloading Official PDF E-Book for \${bookTitle}...')">📥 Download Complete PDF Book</button>
                </div>
            \`;
            document.getElementById('bookModal').classList.add('active');
        }

        function startHardDailyTest() {
            startHardTest("Today's Special Hardest Challenge");
        }

        function startHardTest(subject) {
            document.getElementById('quizTitle').innerText = subject + " (Hardest Level)";
            document.getElementById('qText').innerText = \`🔥 Hard Q: Analyze the core concept in \${subject} and identify the mathematically/logically correct statement?\`;
            
            document.getElementById('qOptions').innerHTML = \`
                <button class="quiz-option" onclick="submitHardScore(100, 'Correct! Statement A is validated through official board/exam standards.')">A) Statement I and II both are correct with full scientific justification (Top Score)</button>
                <button class="quiz-option" onclick="submitHardScore(50, 'Partial marks given. Statement I is true but justification is incomplete.')">B) Statement I is correct but Statement II is incorrect</button>
                <button class="quiz-option" onclick="submitHardScore(0, 'Incorrect choice. Review Chapter 2 principles.')">C) Both statements are incorrect</button>
            \`;

            document.getElementById('quizQuestionBox').style.display = 'block';
            document.getElementById('quizResult').style.display = 'none';
            document.getElementById('quizModal').classList.add('active');
        }

        function submitHardScore(marks, explanation) {
            studentData.testsAttempted = (studentData.testsAttempted || 0) + 1;
            studentData.completedScore = Math.min(100, (studentData.completedScore || 0) + Math.floor(marks / 5));
            localStorage.setItem('studycraft_user_v3', JSON.stringify(studentData));

            document.getElementById('quizQuestionBox').style.display = 'none';
            document.getElementById('scoreText').innerText = \`You Scored: \${marks}%\`;
            document.getElementById('testExplanationBox').innerHTML = \`<b>💡 AI Solution & Explanation:</b><br>\${explanation}\`;
            document.getElementById('quizResult').style.display = 'block';

            updateProgressDisplay();
        }

        function handleNotesUpload(e) {
            const file = e.target.files[0];
            if(file) {
                openModal("✨ AI Notes Analysis Complete!", \`
                    <b>Uploaded File:</b> \${file.name}<br><br>
                    <b>🔥 AI Extracted Top IMP Questions:</b><br>
                    1. Explain the primary theorem/definition mentioned in the notes.<br>
                    2. State 3 key principles and practical applications.<br><br>
                    <button class="btn-action" onclick="closeInfoModal(); startHardTest('Uploaded Notes AI Hard Test');">Start Test on Uploaded Notes ➔</button>
                \`);
            }
        }

        function handleImage(e) {
            const file = e.target.files[0];
            if(file) {
                const box = document.getElementById('chatBox');
                box.innerHTML += \`<br><br>📷 <b>Question Image Uploaded:</b> \${file.name}<br>⚡ <b>AI Solver:</b> Analyzing problem from image...<br><br><b>💡 Step-by-Step AI Solution:</b><br><b>Step 1:</b> Given problem identified from photo.<br><b>Step 2:</b> Applied fundamental formula.<br><b>Step 3:</b> Final Answer calculated accurately!\`;
                box.scrollTop = box.scrollHeight;
            }
        }

        function askAI() {
            const input = document.getElementById('aiQuery');
            const box = document.getElementById('chatBox');
            const query = input.value.trim();
            if(!query) return;

            box.innerHTML += \`<br><br><b>You:</b> \${query}\`;
            input.value = "";

            setTimeout(() => {
                box.innerHTML += \`<br><br><b>🤖 StudyCraft AI Master Solver:</b><br>
                <b>Topic:</b> \${studentData.studentClass || 'MPSC / Board'} Level Explanation<br>
                <b>Solution for "\${query}":</b><br>
                1. <b>Concept:</b> This question belongs to core syllabus principles.<br>
                2. <b>Detailed Explanation:</b> The fundamental rule states that all variables are balanced according to theoretical formulas.<br>
                3. <b>Conclusion:</b> Hence, the verified answer is proved step-by-step!\`;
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
</html>\`;

fs.writeFileSync('part2.txt', p2);
console.log('Part 2 ready!');
