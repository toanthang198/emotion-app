from flask import Flask, render_template, request, jsonify
import os
from datetime import datetime
from collections import Counter

app = Flask(__name__)
UPLOAD_FOLDER = 'uploads'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)

# Lưu dữ liệu cảm xúc
emotions_data = []

@app.route('/')
def student_page():
    return render_template('index.html')

@app.route('/teacher')
def teacher_page():
    # Đếm số lượng từng loại cảm xúc
    counter = Counter([e['emotion'] for e in emotions_data])
    return render_template('teacher.html', emotions=emotions_data, counter=counter)

@app.route('/submit', methods=['POST'])
def submit_emotion():
    emotion = request.form.get('emotion')
    audio = request.files.get('audio')

    filename = None
    if audio:
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
        filename = os.path.join(UPLOAD_FOLDER, f"{emotion}_{timestamp}.wav")
        audio.save(filename)

    emotions_data.append({
        'emotion': emotion,
        'audio': filename,
        'time': datetime.now().strftime("%H:%M:%S - %d/%m/%Y")
    })

    return jsonify(success=True)

if __name__ == "__main__":
    app.run(debug=True)
