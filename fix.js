const fs = require('fs');

const cleanHtml = `<!DOCTYPE html>
<html lang="mr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>StudyCraft AI - Super Learning App</title>
    <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" rel="stylesheet">
    <style>
        :root { --primary: #1d61e7; --bg: #f3f5f9; --card: #ffffff; --text: #0f172a; }
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Plus Jakarta Sans', sans-serif; }
        body { background: var(--bg); color: var(--text); padding-bottom: 30px; }

        .header { background: #fff; padding: 1rem; border-bottom: 1px solid #e2e8f0; display: flex; align-items: center; justify-content: space-between; position: sticky; top: 0; z-index: 10; }
        .logo { font-weight: 800; font-size: 1.2rem; color: var(--primary); display: flex; align-items: center; gap: 8px; }

        .container { max-width: 600px; margin: 0 auto; padding: 1.2rem; display: flex; flex-direction: column; gap: 1rem; }

        .hero { background: linear-gradient(135deg, #0d2a5c, #1a4fba); border-radius: 20px; padding: 1.5rem; color: white; }
        .hero h2 { font-size: 1.3rem; margin-bottom: 0.3rem; }
        .hero p { font-size: 0.85rem; opacity: 0.9; }

        .section-title { font-size: 1.1rem; font-weight: 700; margin-top: 0.5rem; }

        .card { background: var(--card); border: 1px solid #e2e8f0; border-radius: 16px; padding: 1.2rem; display: flex; flex-direction: column; gap: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.03); }
        .card h3 { font-size: 1rem; color: #1e293b; }
        .card p { font-size: 0.82rem; color: #64748b; }

        .btn { background: var(--primary); color: white; border: none; padding: 0.7rem 1.2rem; border-radius: 10px; font-weight: 700; font-size: 0.85rem; cursor: pointer; display: inline-block; text-align: center; margin-top: 5px; }
        .btn-green { background: #10b981; }
        .btn-red { background: #ef4444; }

        .modal { display: none; position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 1000; justify-content: center; align-items: flex-end; }
        .modal.active { display: flex; }
        .modal-content { background: #fff; width: 100%; max-width: 600px; border-radius: 24px 24px 0 0; padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; max-height: 80vh; overflow-y: auto; }

        .chat-box { background: #f8fafc; border-radius: 12px; padding: 1rem; min-height: 150px; font-size: 0.9rem; border: 1px solid #e2e8f0; }
        .input-row { display: flex; gap: 8px; margin-top: 8px; }
        .input-row input { flex: 1; padding: 0.7rem; border-radius: 8px; border: 1px solid #cbd5e1; outline: none; }
    </style>
</head>
<body>

    <div class="header">
        <div class="logo">🎓 StudyCraft AI</div>
        <button class="btn" style="padding: 0.4rem 0.8rem; font-size:0.75rem;" onclick="openAI()">🤖 Ask AI</button>
    </div>

    <div class="container">
        <div class="hero">
            <h2>Welcome to StudyCraft 🚀</h2>
            <p>E-Books, Hard Test Series & AI Solution Hub</p>
        </div>

        <div class="section-title">📖 Subjects & E-Books (MPSC / Board)</div>

        <div class="card">
            <h3>📘 भारतीय राज्यघटना (M. Laxmikanth / Polity)</h3>
            <p>MPSC & Competitive Exam Standard Reference Book & Notes.</p>
            <button class="btn" onclick="openBook('भारतीय राज्यघटना (Polity)')">Open Subject & E-Book ➔</button>
        </div>

        <div class="card">
            <h3>📗 महाराष्ट्राचा इतिहास व संस्कृती</h3>
            <p>स्टेट बोर्ड + गाथा इतिहास सविस्तर नोट्स.</p>
            <button class="btn" onclick="openBook('महाराष्ट्राचा इतिहास व संस्कृती')">Open Subject & E-Book ➔</button>
        </div>

        <div class="card">
            <h3>📙 गणित भाग १ व २ / Science</h3>
            <p>इयत्ता १० वी / MPSC CSAT विषय व सूत्रे.</p>
            <button class="btn" onclick="openBook('गणित व विज्ञान (Mathematics & Science)')">Open Subject & E-Book ➔</button>
        </div>

        <div class="section-title">🔥 Daily Hardest Test Series</div>
        <div class="card">
            <h3>⚡ Today's Challenging Mock Test</h3>
            <p>Daily Real-Time Updating Hardest Exam Questions with Explanations.</p>
            <button class="btn btn-red" onclick="startTest()">Start Hard Test Challenge ➔</button>
        </div>
    </div>

    <!-- E-Book Modal -->
    <div class="modal" id="bookModal">
        <div class="modal-content">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h3 id="bookTitle">Book Reader</h3>
                <span style="cursor:pointer; font-size:1.4rem; font-weight:bold;" onclick="closeModal('bookModal')">✕</span>
            </div>
            <hr>
            <p style="font-size:0.85rem; color:#475569;"><b>📖 Official E-Book Syllabus & PDF Viewer:</b></p>
            <ul style="padding-left:20px; font-size:0.88rem; line-height:1.8;">
                <li><b>Chapter 1:</b> मूलभूत हक्क, राज्यघटनेची वैशिष्ट्ये व तत्त्वे</li>
                <li><b>Chapter 2:</b> महत्त्वाचे कायदे, अनुच्छेद व घटनादुरुस्ती</li>
                <li><b>Chapter 3:</b> MPSC / Board परीक्षांमधील PYQ प्रश्नसंच</li>
                <li><b>Chapter 4:</b> परीक्षाभिमुख IMP नोट्स व सराव प्रश्न</li>
            </ul>
            <button class="btn btn-green" onclick="alert('Downloading Full PDF Book...')">📥 Download Complete Book PDF</button>
            <button class="btn btn-red" onclick="closeModal('bookModal')">Close Reader</button>
        </div>
    </div>

    <!-- Test Modal -->
    <div class="modal" id="testModal">
        <div class="modal-content">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h3>🔥 Hardest Level Mock Test</h3>
                <span style="cursor:pointer; font-size:1.4rem; font-weight:bold;" onclick="closeModal('testModal')">✕</span>
            </div>
            <div id="testBody">
                <p style="font-size:0.95rem; font-weight:700; margin:10px 0;">Q: राज्यघटनेच्या कलम ३६८ नुसार घटनादुरुस्तीबाबत खालीलपैकी कोणते विधान बरोबर आहे?</p>
                <button class="btn" style="background:#f1f5f9; color:#0f172a; width:100%; text-align:left; margin:5px 0;" onclick="submitAnswer(true)">A) घटनादुरुस्ती विधेयक संसदेच्या कोणत्याही सभागृहात मांडता येते (Correct Answer)</button>
                <button class="btn" style="background:#f1f5f9; color:#0f172a; width:100%; text-align:left; margin:5px 0;" onclick="submitAnswer(false)">B) ते फक्त लोकसभेतच मांडता येते</button>
            </div>
            <div id="testResult" style="display:none; text-align:center;">
                <h2 style="color:#10b981;">🎉 Result: 100% Correct!</h2>
                <p style="font-size:0.85rem; margin:10px 0;"><b>💡 Explanation:</b> कलम ३६८ नुसार घटनादुरुस्ती विधेयक संसदेच्या कोणत्याही सभागृहात मांडता येते.</p>
                <button class="btn" onclick="closeModal('testModal')">Done</button>
            </div>
        </div>
    </div>

    <!-- AI Modal -->
    <div class="modal" id="aiModal">
        <div class="modal-content">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h3>🤖 StudyCraft AI Master Tutor</h3>
                <span style="cursor:pointer; font-size:1.4rem; font-weight:bold;" onclick="closeModal('aiModal')">✕</span>
            </div>
            <div class="chat-box" id="chatBox">
                👋 <b>नमस्कार!</b> मी तुमचा AI स्टडी असिस्टंट आहे.<br>गणित, विज्ञान, इतिहास, MPSC किंवा कोणत्याही विषयातील डाऊट इथे टाईप करा किंवा विचार:
            </div>
            <div class="input-row">
                <input type="text" id="aiInput" placeholder="तुमचा प्रश्न विचार...">
                <button class="btn" onclick="askAI()">Send</button>
            </div>
        </div>
    </div>

    <script>
        function openBook(title) {
            document.getElementById('bookTitle').innerText = title + " - Digital Reader";
            document.getElementById('bookModal').classList.add('active');
        }

        function startTest() {
            document.getElementById('testBody').style.display = 'block';
            document.getElementById('testResult').style.display = 'none';
            document.getElementById('testModal').classList.add('active');
        }

        function submitAnswer(isCorrect) {
            if(isCorrect) {
                document.getElementById('testBody').style.display = 'none';
                document.getElementById('testResult').style.display = 'block';
            } else {
                alert('गलत उत्तर! पुन्हा प्रयत्न करा.');
            }
        }

        function openAI() { document.getElementById('aiModal').classList.add('active'); }

        function closeModal(id) { document.getElementById(id).classList.remove('active'); }

        function askAI() {
            const inp = document.getElementById('aiInput');
            const box = document.getElementById('chatBox');
            if(!inp.value.trim()) return;
            box.innerHTML += '<br><br><b>तुम्ही:</b> ' + inp.value;
            const q = inp.value;
            inp.value = '';
            setTimeout(() => {
                box.innerHTML += '<br><br><b>🤖 StudyCraft AI:</b> "' + q + '" चे सविस्तर उत्तर:<br>१. संकल्पना: विषयातील मुख्य सूत्र व नियम.<br>२. स्पष्टीकरण: परीक्षाभिमुख मुद्दा व उत्तर सिद्ध झाले आहे.';
            }, 300);
        }
    </script>
</body>
</html>`;

fs.writeFileSync('public/index.html', cleanHtml);
console.log('Successfully created clean index.html!');
