from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import openai

app = FastAPI()

# Allow frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"message": "Welcome to PathHealth API"}

@app.post("/generate-careplan")
async def generate_careplan(prompt: str):
    # Mock AI call (replace with real OpenAI API integration)
    return {"careplan": f"AI-generated care plan based on: {prompt}"}
