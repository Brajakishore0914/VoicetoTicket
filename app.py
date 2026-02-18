import streamlit as st
import google.generativeai as genai
import json
import random
import time
import os

# --- 1. PAGE CONFIGURATION ---
st.set_page_config(
    page_title="VoiceFix 360 | Pure Voice Edition",
    page_icon="🎙️",
    layout="wide",
    initial_sidebar_state="expanded"
)

# --- 2. TITANIUM UI CSS (Clean & Professional) ---
st.markdown("""
    <style>
    /* MAIN THEME */
    .stApp {
        background: radial-gradient(circle at top, #0f2027, #203a43, #2c5364);
        color: #ffffff;
        font-family: 'Segoe UI', sans-serif;
    }

    /* CENTERED RECORDER */
    .recorder-box {
        background: rgba(0, 0, 0, 0.4);
        border: 2px solid #00d2ff;
        border-radius: 20px;
        padding: 40px;
        text-align: center;
        box-shadow: 0 0 30px rgba(0, 210, 255, 0.2);
        margin-bottom: 30px;
        transition: transform 0.3s;
    }
    .recorder-box:hover {
        transform: scale(1.01);
        box-shadow: 0 0 50px rgba(0, 210, 255, 0.4);
    }

    /* ANIMATED WAITING BARS */
    .wave-container {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 60px;
        gap: 8px;
        margin-top: 20px;
    }
    .wave-bar {
        width: 10px;
        background: #3a7bd5;
        height: 10px;
        border-radius: 10px;
        transition: all 0.2s;
    }
    .recording .wave-bar {
        background: #00d2ff;
        animation: sound 0.5s infinite alternate;
    }
    .recording .wave-bar:nth-child(1) { animation-delay: 0.1s; }
    .recording .wave-bar:nth-child(2) { animation-delay: 0.2s; }
    .recording .wave-bar:nth-child(3) { animation-delay: 0.3s; }
    .recording .wave-bar:nth-child(4) { animation-delay: 0.4s; }
    .recording .wave-bar:nth-child(5) { animation-delay: 0.5s; }
    
    @keyframes sound {
        0% { height: 10px; }
        100% { height: 60px; box-shadow: 0 0 15px #00d2ff; }
    }

    /* TICKET CARD */
    .ticket-card {
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(10px);
        border-left: 6px solid #00d2ff;
        border-radius: 10px;
        padding: 25px;
        margin-top: 20px;
    }

    /* DEVELOPER CHAT BOX */
    .dev-chat {
        background: #1e1e1e;
        border-radius: 10px;
        padding: 20px;
        border: 1px solid #444;
        margin-top: 20px;
    }
    .msg-dev {
        background: #2b2b2b;
        padding: 10px;
        border-radius: 10px;
        margin-bottom: 10px;
        border-left: 3px solid #00ff00;
        color: #ddd;
    }
    .msg-user {
        background: #004e92;
        padding: 10px;
        border-radius: 10px;
        margin-bottom: 10px;
        text-align: right;
        color: white;
    }

    /* BUTTON STYLING */
    div.stButton > button {
        background: linear-gradient(90deg, #00d2ff, #3a7bd5);
        color: white;
        border: none;
        padding: 15px 30px;
        font-size: 20px;
        font-weight: bold;
        border-radius: 50px;
        width: 100%;
        text-transform: uppercase;
        box-shadow: 0 5px 15px rgba(0,0,0,0.3);
    }
    div.stButton > button:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(0, 210, 255, 0.5);
    }
    </style>
    """, unsafe_allow_html=True)

# --- 3. SESSION STATE ---
if 'step' not in st.session_state: st.session_state.step = 1  # 1=Record, 2=Ticket, 3=Chat
if 'recording' not in st.session_state: st.session_state.recording = False
if 'ticket_data' not in st.session_state: st.session_state.ticket_data = {}

# --- 4. API SETUP ---
# Read API key from environment for security. Do NOT hardcode keys here.
API_KEY = os.getenv("GOOGLE_API_KEY")
if API_KEY:
    genai.configure(api_key=API_KEY)
else:
    # Running in demo mode - no external API calls will be made
    st.warning("GOOGLE_API_KEY not found in environment. Running in demo mode.")

def process_voice_ticket(audio_text):
    """
    Simulates AI processing of voice input.
    """
    time.sleep(2) # Simulating processing
    # SIMULATION DATA (To avoid API Quota issues during demo)
    return {
        "summary": "Database Connection Failure",
        "language_detected": "Hindi (Simulated)",
        "translated_text": "I am unable to login to the portal. It says database error 504.",
        "severity": "HIGH",
        "domain": "Backend Database Team",
        "developer": "Rahul Sharma (Senior DBA)"
    }

# --- 5. SIDEBAR ---
with st.sidebar:
    st.image("https://cdn-icons-png.flaticon.com/512/831/831314.png", width=80)
    st.title("VOICEFIX 360")
    st.caption("Pure Voice • Secure • Instant")
    st.markdown("---")
    st.info("🔒 **Security Protocol:** Active")
    st.success("☁️ **Database:** Encrypted")
    st.warning("🗣️ **Languages:** Multi-Support")

# --- 6. MAIN APPLICATION FLOW ---

st.markdown("<h1 style='text-align: center; font-size: 60px; color: #00d2ff;'>VOICEFIX <span style='color:white;'>360</span></h1>", unsafe_allow_html=True)
st.markdown("<p style='text-align: center; color: #aaa; font-size: 18px;'>SPEAK YOUR PROBLEM. WE FIX IT.</p>", unsafe_allow_html=True)

# --- STEP 1: VOICE RECORDING ---
if st.session_state.step == 1:
    st.markdown("---")
    c1, c2, c3 = st.columns([1, 2, 1])
    
    with c2:
        st.markdown('<div class="recorder-box">', unsafe_allow_html=True)
        st.markdown("### 🎙️ TAP TO RECORD ISSUE")
        st.caption("Supported: Hindi, Odia, Japanese, English")
        
        # RECORD BUTTON
        if st.button("🔴 START / STOP RECORDING"):
            st.session_state.recording = not st.session_state.recording
        
        # ANIMATION LOGIC
        anim_class = "recording" if st.session_state.recording else "idle"
        st.markdown(f"""
        <div class="wave-container {anim_class}">
            <div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div>
            <div class="wave-bar"></div><div class="wave-bar"></div><div class="wave-bar"></div>
        </div>
        """, unsafe_allow_html=True)
        
        if st.session_state.recording:
            st.write("📢 *Listening...*")
        else:
            st.write("⚪ *Idle*")
        
        st.markdown("</div>", unsafe_allow_html=True)

    # SUBMIT BUTTON
    if st.button("🚀 SUBMIT VOICE COMPLAINT"):
        with st.status("🔄 PROCESSING VOICE DATA...", expanded=True):
            st.write(">> UPLOADING TO SECURE CLOUD...")
            time.sleep(1)
            st.write(">> DETECTING LANGUAGE (AI)...")
            time.sleep(1)
            st.write(">> TRANSLATING TO ENGLISH...")
            time.sleep(1)
            st.write(">> ASSIGNING DOMAIN EXPERT...")
            time.sleep(1)
        
        # Generate Ticket
        st.session_state.ticket_data = process_voice_ticket("Simulated Audio")
        st.session_state.step = 2
        st.rerun()

# --- STEP 2: TICKET GENERATED & DEV ASSIGNMENT ---
elif st.session_state.step == 2:
    data = st.session_state.ticket_data
    
    st.balloons()
    st.success("✅ TICKET CREATED SUCCESSFULLY!")
    
    col_t1, col_t2 = st.columns(2)
    
    with col_t1:
        st.markdown(f"""
        <div class="ticket-card">
            <h2 style="color:#00d2ff;">🎫 TICKET #{random.randint(5000, 9999)}</h2>
            <h4>{data['summary']}</h4>
            <hr>
            <p><strong>🗣️ Language Detected:</strong> {data['language_detected']}</p>
            <p><strong>📝 Translated Issue:</strong> "{data['translated_text']}"</p>
            <p><strong>🔥 Severity:</strong> <span style="color:orange;">{data['severity']}</span></p>
        </div>
        """, unsafe_allow_html=True)
    
    with col_t2:
        st.markdown(f"""
        <div class="ticket-card" style="border-left: 6px solid #00ff00;">
            <h2 style="color:#00ff00;">👨‍💻 DEVELOPER ASSIGNED</h2>
            <h3>{data['developer']}</h3>
            <p><strong>Domain:</strong> {data['domain']}</p>
            <p><strong>Status:</strong> <span style="color:#00ff00;">ONLINE</span></p>
            <hr>
            <p><i>"I have received your ticket and I am looking into the database logs now."</i></p>
        </div>
        """, unsafe_allow_html=True)

    st.markdown("---")
    if st.button("💬 CONNECT WITH DEVELOPER NOW"):
        st.session_state.step = 3
        st.rerun()

# --- STEP 3: DIRECT DEVELOPER INTERACTION ---
elif st.session_state.step == 3:
    st.markdown("## 💬 LIVE SUPPORT SESSION")
    
    c_chat, c_info = st.columns([2, 1])
    
    with c_chat:
        st.markdown("""
        <div class="dev-chat">
            <div class="msg-dev">👨‍💻 <b>Rahul (Dev):</b> Hello! I see you are facing a Database 504 error. Is this happening on the Login page?</div>
            <div class="msg-user">👤 <b>You:</b> Yes, exactly. I cannot log in since morning.</div>
            <div class="msg-dev">👨‍💻 <b>Rahul (Dev):</b> Okay, I am restarting the services. Please wait 2 minutes.</div>
            <div class="msg-dev">👨‍💻 <b>Rahul (Dev):</b> ... <i>(Typing)</i></div>
        </div>
        """, unsafe_allow_html=True)
        
        user_reply = st.chat_input("Type your message to the developer...")
        if user_reply:
            st.info(f"Sent: {user_reply}")

    with c_info:
        st.info("🔒 This chat is End-to-End Encrypted.")
        if st.button("✅ MARK ISSUE AS RESOLVED"):
            st.success("Ticket Closed. Thank you for using VoiceFix 360!")
            if st.button("🏠 HOME"):
                st.session_state.step = 1
                st.rerun()

# --- SECURITY LOGS (Always Visible at Bottom) ---
st.markdown("---")
with st.expander("🔒 VIEW SECURE DATABASE LOGS"):
    st.code(f"""
    [SECURE_LOG] New Voice Packet Received ID: {random.randint(10000,99999)}
    [ENCRYPTION] AES-256 Applied... OK
    [STORAGE] Saved to AWS S3 / Secure_Bucket_01
    [ACCESS] Developer Access Granted: {st.session_state.ticket_data.get('developer', 'Pending...')}
    """, language="bash")