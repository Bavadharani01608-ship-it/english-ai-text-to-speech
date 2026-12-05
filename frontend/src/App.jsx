
import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [pitch, setPitch] = useState(0)
  const [volume, setVolume] = useState(1)
  const [rate, setRate] = useState(1)
  const [voice, setVoice] = useState('af_bella')
  const [audioUrl, setAudioUrl] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const generateSpeech = async () => {
    if (!text.trim()) {
      alert('Please enter some text!')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch('https://english-ai-text-to-speech-1.onrender.com/api/tts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          text,
          speed: rate,
          voice: voice
        })
      })

      if (!response.ok) {
        const data = await response.json()
        throw new Error(data.error || 'Audio generation failed')
      }

      const blob = await response.blob()

      if (audioUrl) {
        URL.revokeObjectURL(audioUrl)
      }

      setAudioUrl(URL.createObjectURL(blob))

    } catch (err) {
      console.error(err)
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const player = document.getElementById('audio-player')

    if (player) {
      player.volume = volume

      const pitchFactor = Math.pow(2, pitch / 12)
      player.playbackRate = rate * pitchFactor

      player.preservesPitch = false
      player.mozPreservesPitch = false
      player.webkitPreservesPitch = false
    }
  }, [volume, pitch, rate, audioUrl])

  const stopAudio = () => {
    const player = document.getElementById('audio-player')

    if (player) {
      player.pause()
      player.currentTime = 0
    }
  }

  const downloadAudio = () => {
    if (!audioUrl) return

    const link = document.createElement('a')
    link.href = audioUrl
    link.download = 'speech.wav'
    document.body.appendChild(link)
    link.click()
    link.remove()
  }

  return (
    <div className="app">
      <h1>Text to Speech Converter</h1>

      <p>Convert your text into speech easily.</p>

      <textarea
        placeholder="Enter your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="settings">

        <label>Select Voice:</label>
        <select
          value={voice}
          onChange={(e) => setVoice(e.target.value)}
        >
          <option value="af_bella">Bella - Female</option>
          <option value="am_michael">Michael - Male</option>
        </select>

        <label>Pitch: {pitch > 0 ? '+' : ''}{pitch} semitones</label>
        <input
          type="range"
          min="-6"
          max="6"
          step="1"
          value={pitch}
          onChange={(e) => setPitch(Number(e.target.value))}
        />

        <label>Volume: {Math.round(volume * 100)}%</label>
        <input
          type="range"
          min="0"
          max="1"
          step="0.1"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />

        <label>Speed: {rate}x</label>
        <input
          type="range"
          min="0.5"
          max="2"
          step="0.1"
          value={rate}
          onChange={(e) => setRate(Number(e.target.value))}
        />

      </div>

      <div className="buttons">

        <button
          onClick={generateSpeech}
          disabled={loading}
        >
          {loading ? 'Generating...' : 'Generate Speech'}
        </button>

        <button onClick={stopAudio}>
          Stop
        </button>

        <button
          onClick={downloadAudio}
          disabled={!audioUrl}
        >
          Download WAV
        </button>

      </div>

      {error && <p className="error">{error}</p>}

      {audioUrl && (
        <div className="audio-section">
          <h3>Generated Audio</h3>

          <audio
            id="audio-player"
            controls
            src={audioUrl}
          />

          <p>Audio generated successfully!</p>
        </div>
      )}

    </div>
  )
}

export default App
