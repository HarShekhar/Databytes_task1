const socket=new WebSocket("ws://127.0.0.1:8000/ws");

socket.onopen=()=>{
    console.log("Connected");
}

socket.onmessage=(event)=>{
    const result=JSON.parse(event.data);
    document.getElementById("result").innerHTML=
        `  
        Digit: ${result.label}
        <br>
        Confidence: ${(result.confidence*100).toFixed(2)}%
        `;
}

async function predictDigit(){
    const fileInput=document.getElementById("imageInput");
    const file=fileInput.files[0];

    if(!file){
        alert("Select an image first");
        return;
    }
    const buffer=await file.arrayBuffer()
    socket.send(buffer);
}

async function showPreview(){
    const fileInput=document.getElementById("imageInput");
    const file=fileInput.files[0];
    if(!file){
        alert("Select an image first");
        return;
    }
    const imagePrev=document.getElementById("imagePreview");
    const url=URL.createObjectURL(file);
    imagePrev.src=url;
    imagePrev.style.display="block";
}