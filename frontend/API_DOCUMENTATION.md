English AI Text-to-Speech API Documentation



1\. Project Overview

The English AI Text-to-Speech API converts written English text into natural-sounding speech using the Kokoro AI model.



2\. Base URL



https://english-ai-text-to-speech-1.onrender.com





3\. API Endpoint



Generate Speech



\- Method: POST

\- Endpoint: /api/tts

\- Full URL: https://english-ai-text-to-speech-1.onrender.com/api/tts

\- Content-Type: application/json



4\. Request Parameters



| Parameter | Type | Description |

|---|---|---|

| text | String | Text to convert into speech |

| voice | String | Voice ID used for speech generation |



5\. Sample Request





{

&#x20; "text": "Hello! Welcome to English AI Text-to-Speech.",

&#x20; "voice": "af\_heart"

}



6\. Available Voices



| Voice ID | Voice Type |

|---|---|

| af\_heart | Female |

| af\_bella | Female |

| am\_adam | Male |

| am\_michael | Male |



7\. Sample Response



Success Response:



\- Status Code: 200 OK

\- Content-Type: audio/wav

\- Response Body: Generated WAV audio file.



8\. Error Handling



| Status Code | Description |

|---|---|

| 400 | Invalid or missing input |

| 500 | Internal server error |



9\. Technologies Used



\- React.js

\- Node.js

\- Express.js

\- Kokoro AI

\- ONNX Runtime



10\. Testing



The API can be tested using Postman.



1\. Select POST method.

2\. Enter the API endpoint.

3\. Select Body → raw → JSON.

4\. Enter the sample request.

5\. Click Send to generate speech.

