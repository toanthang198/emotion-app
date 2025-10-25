let selectedEmotion = null;
let mediaRecorder;
let audioChunks = [];

function selectEmotion(emotion) {
  selectedEmotion = emotion;
  document.getElementById("status").textContent = "Cảm xúc của em: " + emotion;
}

document.getElementById("recordButton").addEventListener("click", async () => {
  if (!selectedEmotion) {
    alert("Em hãy chọn cảm xúc trước khi ghi âm nhé!");
    return;
  }

  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  mediaRecorder = new MediaRecorder(stream);

  mediaRecorder.start();
  audioChunks = [];
  document.getElementById("status").textContent = "🎙️ Đang ghi âm (5 giây)...";

  mediaRecorder.addEventListener("dataavailable", event => {
    audioChunks.push(event.data);
  });

  mediaRecorder.addEventListener("stop", async () => {
    const audioBlob = new Blob(audioChunks, { type: 'audio/wav' });
    const formData = new FormData();
    formData.append('emotion', selectedEmotion);
    formData.append('audio', audioBlob, 'record.wav');

    await fetch('/submit', { method: 'POST', body: formData });
    document.getElementById("status").textContent = "✅ Gửi thành công!";
  });

  setTimeout(() => {
    mediaRecorder.stop();
  }, 5000);
});
