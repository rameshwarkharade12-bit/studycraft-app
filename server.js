<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>StudyCraft AI - Smart Exam Assistant</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Inter', sans-serif; }
        body { background-color: #0d0f12; color: #f3f4f6; display: flex; flex-direction: column; height: 100vh; overflow: hidden; }

        /* Header */
        header { display: flex; align-items: center; justify-content: space-between; padding: 16px 20px; background: rgba(18, 20, 26, 0.8); backdrop-filter: blur(10px); border-bottom: 1px solid #1f242d; }
        .logo-area { display: flex; align-items: center; gap: 10px; font-weight: 700; font-size: 1.2rem; color: #6366f1; }
        .logo-area i { font-size: 1.4rem; }
        .pro-badge { background: linear-gradient(135deg, #6366f1, #a855f7); color: #fff; padding: 4px 10px; border-radius: 20px; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.5px; }

        /* Main Container */
        #chat-container { flex: 1; overflow-y: auto; padding: 20px; display: flex; flex-direction: column; gap: 18px; scroll-behavior: smooth; }

        /* Welcome Section */
        .welcome-card { background: #161922; border: 1px solid #252b37; border-radius: 16px; padding: 24px; text-align: center; margin-top: auto; margin-bottom: auto; }
        .welcome-card h2 { font-size: 1.5rem; margin-bottom: 8px; color: #ffffff; }
        .welcome-card p { color: #9ca3af; font-size: 0.9rem; margin-bottom: 20px; }
        
        /* Mode Selectors */
        .mode-container { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-bottom: 15px; }
        .mode-chip { background: #1f2430; border: 1px solid #2d3546; color: #d1d5db; padding: 8px 16px; border-radius: 20px; font-size: 0.85rem; font-weight: 500; cursor: pointer; transition: all 0.2s ease; display: flex; align-items: center; gap: 6px; }
        .mode-chip.active { background: #6366f1; color: #fff; border-color: #6366f1; box-shadow: 0 4px 12px rgba(99, 102, 241, 0.3); }

        /* Messages */
        .msg-row { display: flex; width: 100%; }
        .msg-row.user { justify-content: flex-end; }
        .msg-row.ai { justify-content: flex-start; }

        .message { max-width: 85%; padding: 14px 18px; border-radius: 16px; font-size: 0.95rem; line-height: 1.6; position: relative; word-wrap: break-word; }
        .user-msg { background: #6366f1; color: #ffffff; border-bottom-right-radius: 4px; }
        .ai-msg { background: #161922; color: #e5e7eb; border: 1px solid #252b37; border-bottom-left-radius: 4px; white-space: pre-wrap; }

        /* Input Area */
        #input-area { padding: 16px; background: #12141a; border-top: 1px solid #1f242d; }
        .input-wrapper { background: #1a1d26; border: 1px solid #2d3546; border-radius: 24px; display: flex; align-items: center; padding: 6px 8px 6px 16px; transition: border-color 0.2s; }
        .input-wrapper:focus-within { border-color: #6366f1; }
        textarea { flex: 1; background: transparent; border: none; outline: none; color: #ffffff; font-size: 0.95rem; resize: none; height: 24px; max-height: 120px; }
        .send-btn { background: #6366f1; color: #ffffff; border: none; width: 40px; height: 40px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: transform 0.2s; }
        .send-btn:hover { transform: scale(1.05); }

        /* Loading Animation */
        .typing-dots { display: flex; gap: 4px; padding: 4px 8px; }
        .dot { width: 6px; height: 6px; background: #9ca3af; border-radius: 50%; animation: blink 1.4s infinite ease-in-out both; }
        .dot:nth-child(1) { animation-delay: -0.32s; }
        .dot:nth-child(2) { animation-delay: -0.16s; }
        @keyframes blink { 0%, 80%, 100% { opacity: 0.3; } 40% { opacity: 1; } }
    </style>
</head>
<body>

    <header>
        <div class="logo-area">
            <i class="fa-solid fa-graduation-cap"></i>
            <span>StudyCraft AI</span>
        </div>
        <span class="pro-badge">PRO EDITION</span>
    </header>

    <div id="chat-container">
        <div class="welcome-card" id="welcome-card">
            <h2>तुमचा वैयक्तिक AI अभ्यासू मित्र 🚀</h2>
            <p>कोणताही प्रश्न विचारा, धड्याचा सारांश मिळवा किंवा सरावासाठी प्रश्नमंजुषा तयार करा.</p>
            
            <div class="mode-container">
                <div class="mode-chip active" onclick="selectMode('explain', this)"><i class="fa-solid fa-lightbulb"></i> Explain Clearly</div>
                <div class="mode-chip" onclick="selectMode('summary', this)"><i class="fa-solid fa-file-lines"></i> Summarize Notes</div>
                <div class="mode-chip" onclick="selectMode('quiz', this)"><i class="fa-solid fa-list-check"></i> Practice Quiz</div>
            </div>
        </div>
    </div>

    <div id="input-area">
        <div class="input-wrapper">
            <textarea id="user-input" placeholder="तुमचा प्रश्न किंवा टॉपिक टाका..." rows="1"></textarea>
            <button class="send-btn" onclick="sendQuery()"><i class="fa-solid fa-arrow-up"></i></button>
        </div>
    </div>

    <script>
        let currentMode = 'explain';

        function selectMode(mode, element) {
            currentMode = mode;
            document.querySelectorAll('.mode-chip').forEach(chip => chip.classList.remove('active'));
            element.classList.add('active');
        }

        async function sendQuery() {
            const input = document.getElementById('user-input');
            const text = input.value.trim();
            if (!text) return;

            const welcome = document.getElementById('welcome-card');
            if (welcome) welcome.remove();

            const chatContainer = document.getElementById('chat-container');

            // Append User Message
            const userRow = document.createElement('div');
            userRow.className = 'msg-row user';
            userRow.innerHTML = `<div class="message user-msg">${escapeHtml(text)}</div>`;
            chatContainer.appendChild(userRow);

            input.value = '';

            // Append AI Typing Message
            const aiRow = document.createElement('div');
            aiRow.className = 'msg-row ai';
            aiRow.innerHTML = `
                <div class="message ai-msg">
                    <div class="typing-dots">
                        <div class="dot"></div>
                        <div class="dot"></div>
                        <div class="dot"></div>
                    </div>
                </div>`;
            chatContainer.appendChild(aiRow);
            chatContainer.scrollTop = chatContainer.scrollHeight;

            try {
                const response = await fetch('/study-ai', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ prompt: text, mode: currentMode })
                });

                const data = await response.json();
                aiRow.querySelector('.ai-msg').innerText = data.reply;
            } catch (err) {
                aiRow.querySelector('.ai-msg').innerText = "काहीतरी चूक झाली. कृपया पुन्हा प्रयत्न करा.";
            }

            chatContainer.scrollTop = chatContainer.scrollHeight;
        }

        function escapeHtml(text) {
            return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
        }
    </script>
</body>
</html>

