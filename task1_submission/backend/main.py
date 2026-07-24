from fastapi import FastAPI,UploadFile,File,WebSocket,WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from model import predict

app=FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message":"backend is running"}

# @app.post("/predict")
# async def predict_digit(file:UploadFile=File(...)):
#     image_bytes =await file.read()
#     result=predict(image_bytes)
#     return result

@app.websocket('/ws')
async def websocket_endpoint(websocket:WebSocket):
    await websocket.accept()
    try:
        while True:
            image_bytes=await websocket.receive_bytes()
            result=predict(image_bytes)
            await websocket.send_json(result)
    except WebSocketDisconnect:
        print("Client disconnected")