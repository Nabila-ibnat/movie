import streamlit as st
import os

st.set_page_config(
    page_title="AnimeRec — Smart Anime Recommendations",
    page_icon="🎌",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# Hide Streamlit default chrome
st.markdown("""
    <style>
        #MainMenu, header, footer { visibility: hidden; }
        .block-container { padding: 0 !important; margin: 0 !important; max-width: 100% !important; }
        [data-testid="stAppViewContainer"] { padding: 0 !important; }
        [data-testid="stVerticalBlock"] { gap: 0 !important; }
    </style>
""", unsafe_allow_html=True)

# Read the index.html file
html_path = os.path.join(os.path.dirname(__file__), "index.html")

with open(html_path, "r", encoding="utf-8") as f:
    html_content = f.read()

# Render the full dashboard using Streamlit's HTML component
st.components.v1.html(html_content, height=900, scrolling=True)
