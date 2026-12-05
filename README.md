English AI Text-to-Speech



Project Overview



English AI Text-to-Speech is a web application that converts written English text into natural-sounding speech using Artificial Intelligence. Users can enter text, select different AI voices, generate audio, listen to the speech, and download the generated audio.



Features



\- Convert English text into speech.

\- Multiple AI voice options.

\- Female and male voice selections.

\- AI-based speech generation using Kokoro.

\- Play generated audio in the browser.

\- Download generated audio as a WAV file.

\- Simple and user-friendly interface.



Technologies Used



Frontend

\- React.js

\- Vite

\- HTML

\- CSS

\- JavaScript



Backend

\- Node.js

\- Express.js

\- Kokoro JS



AI Model

\- Kokoro-82M-ONNX



Project Structure



text

english-ai-text-to-speech/

├── backend/

├── frontend/

├── .gitignore

└── README.md





Installation and Setup



Prerequisites

\- Node.js

\- npm

\- Git



1\. Clone the Repository



bash

git clone https://github.com/Bavadharani01608-ship-it/english-ai-text-to-speech.git





2\. Start the Backend



bash

cd backend

npm install

node index.js





Backend URL: http://localhost:5000



3\. Start the Frontend



Open another terminal:





cd frontend

npm install

npm run dev





Frontend URL: `http://localhost:5173`



Available AI Voices



| Voice ID | Voice Type |

|---|---|

| af\_heart | Female |

| af\_bella | Female |

| am\_adam | Male |

| am\_michael | Male |



API Documentation



Method:POST



Endpoint: http://localhost:5000/api/tts



Request Body:





{

&#x20; "text": "Hello! Welcome to English AI Text-to-Speech.",

&#x20; "voice": "af\_heart"

}





Response: Generated audio in WAV format (audio/wav).



Working Process



1\. User enters English text.

2\. User selects an AI voice.

3\. Frontend sends the request to the backend.

4\. Backend processes the text using the Kokoro AI model.

5\. Generated speech is returned as a WAV audio file.

6\. User can listen to or download the audio.



Future Enhancements



\- Add more AI voice options.

\- Support additional languages.

\- Improve speech generation speed.

\- Deploy the application online.



Author



Developed as an AI-based Text-to-Speech project.



License



This project is intended for educational purposes.

