import { Component, OnInit } from '@angular/core';
import { VoiceRecognitionService } from 'src/app/services/ai-comps/voice-recognition.service';

@Component({
  selector: 'app-speak-to-resolve',
  templateUrl: './speak-to-resolve.component.html',
  styleUrls: ['./speak-to-resolve.component.scss'],
})
export class SpeakToResolveComponent implements OnInit {
  isRecording = false;
  oldCmd = '';
  constructor(public service: VoiceRecognitionService) {
    this.service.init();

    this.service.gotText.subscribe((newText) => {
      this.oldCmd = newText;
      console.log('got=', newText);
      setTimeout(() => {
        this.service.text = '';
      }, 3000);
    });
  }

  ngOnInit(): void {}

  startService() {
    this.isRecording = true;
    this.service.start();
  }

  stopService() {
    this.isRecording = false;
    this.service.stop();
  }

  clearText() {
    this.service.text = '';
  }
}
