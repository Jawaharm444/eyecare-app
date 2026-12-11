import { useEffect, useRef, useState } from 'react'
import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision'

const API_URL = 'http://localhost:8080/api/blinks'
const BLINK_THRESHOLD = 0.5
const REPORT_SECONDS = 60
const LOW_BLINK_LIMIT = 8

function App() {
  const videoRef = useRef(null)
  const landmarkerRef = useRef(null)
  const blinkCountRef = useRef(0)
  const eyesClosedRef = useRef(false)

  const [status, setStatus] = useState('Loading model...')
  const [blinkCount, setBlinkCount] = useState(0)
  const [lastMinute, setLastMinute] = useState(null)
  const [warning, setWarning] = useState(false)

  useEffect(() => {
    let animationId
    let reportTimer
    let stream

    async function start() {
      const vision = await FilesetResolver.forVisionTasks(
        'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm'
      )
      landmarkerRef.current = await FaceLandmarker.createFromOptions(vision, {
        baseOptions: {
          modelAssetPath:
            'https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task',
        },
        runningMode: 'VIDEO',
        outputFaceBlendshapes: true,
        numFaces: 1,
      })

      stream = await navigator.mediaDevices.getUserMedia({ video: true })
      videoRef.current.srcObject = stream
      await videoRef.current.play()
      setStatus('Watching your eyes...')

      detect()
      reportTimer = setInterval(report, REPORT_SECONDS * 1000)
    }

    function detect() {
      const video = videoRef.current
      if (video && landmarkerRef.current && video.readyState >= 2) {
        const result = landmarkerRef.current.detectForVideo(video, performance.now())
        const shapes = result.faceBlendshapes?.[0]?.categories
        if (shapes) {
          const left = shapes.find((s) => s.categoryName === 'eyeBlinkLeft')?.score ?? 0
          const right = shapes.find((s) => s.categoryName === 'eyeBlinkRight')?.score ?? 0
          const closed = (left + right) / 2 > BLINK_THRESHOLD

          if (closed && !eyesClosedRef.current) {
            eyesClosedRef.current = true
            blinkCountRef.current += 1
            setBlinkCount(blinkCountRef.current)
          } else if (!closed) {
            eyesClosedRef.current = false
          }
        }
      }
      animationId = requestAnimationFrame(detect)
    }

    async function report() {
      const count = blinkCountRef.current
      blinkCountRef.current = 0
      setBlinkCount(0)
      setLastMinute(count)
      setWarning(count < LOW_BLINK_LIMIT)

      try {
        await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ blinkCount: count, durationSeconds: REPORT_SECONDS }),
        })
      } catch (e) {
        console.error('Could not reach backend', e)
      }
    }

    start().catch((e) => setStatus('Error: ' + e.message))

    return () => {
      cancelAnimationFrame(animationId)
      clearInterval(reportTimer)
      if (stream) stream.getTracks().forEach((t) => t.stop())
    }
  }, [])

  return (
    <div style={{ textAlign: 'center', padding: 20 }}>
      <h1>Eyecare</h1>
      <p>{status}</p>
      <video ref={videoRef} width="320" height="240" muted playsInline />
      <h2>Blinks this minute: {blinkCount}</h2>
      {lastMinute !== null && <p>Last minute: {lastMinute} blinks</p>}
      {warning && (
        <h2 style={{ color: 'red' }}>
          You are blinking too little! Look away and blink a few times.
        </h2>
      )}
    </div>
  )
}

export default App