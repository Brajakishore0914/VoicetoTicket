// Voice Recording Service using Web Audio API
export class VoiceRecorderService {
  constructor() {
    this.mediaRecorder = null;
    this.audioChunks = [];
    this.stream = null;
    this.isRecording = false;
  }

  async startRecording() {
    try {
      this.audioChunks = [];
      this.stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      this.mediaRecorder = new MediaRecorder(this.stream);

      this.mediaRecorder.ondataavailable = (event) => {
        this.audioChunks.push(event.data);
      };

      this.mediaRecorder.onstart = () => {
        this.isRecording = true;
      };

      this.mediaRecorder.start();
      return true;
    } catch (error) {
      console.error("Error accessing microphone:", error);
      return false;
    }
  }

  stopRecording() {
    return new Promise((resolve) => {
      if (this.mediaRecorder && this.isRecording) {
        this.mediaRecorder.onstop = () => {
          const audioBlob = new Blob(this.audioChunks, { type: "audio/wav" });
          const audioUrl = URL.createObjectURL(audioBlob);
          
          // Clean up
          if (this.stream) {
            this.stream.getTracks().forEach(track => track.stop());
          }
          
          this.isRecording = false;
          resolve({
            blob: audioBlob,
            url: audioUrl,
            duration: this.mediaRecorder.state === 'inactive' ? 'recorded' : 'recording'
          });
        };

        this.mediaRecorder.stop();
      } else {
        resolve(null);
      }
    });
  }

  isCurrentlyRecording() {
    return this.isRecording;
  }
}

export default VoiceRecorderService;
