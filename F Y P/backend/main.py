from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Frontend connection allow
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {
        "message": "A.N.U.B.I.S AI Backend Running"
    }

@app.get("/health")
def health():
    return {
        "status": "online",
        "system": "A.N.U.B.I.S AI"
    }