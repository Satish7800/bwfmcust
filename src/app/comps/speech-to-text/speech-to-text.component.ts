import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { VoiceRecognitionService } from 'src/app/services/ai-comps/voice-recognition.service';

@Component({
  selector: 'app-speech-to-text',
  templateUrl: './speech-to-text.component.html',
  styles: [],
})
export class SpeechToTextComponent implements OnInit {
  @Input() isRecording = false;
  @Input() recogText = '';
  @Input() tempText = '';
  @Output() gotText: EventEmitter<any> = new EventEmitter<any>();

  constructor(public service: VoiceRecognitionService) {
    this.service.init();

    this.service.gotText.subscribe((newText) => {
      console.log('newText=', newText);
      if (newText) {
        let txt = newText.replace(/\./g, '').trim();
        console.log('txt=', txt);
        if (txt.trim() !== '') {
          // this.gotText.emit(txt);
          this.recogText = txt;
        }
      }
    });
    this.service.gotTempText.subscribe((tmpTxt) => {
      if (tmpTxt) {
        let txt = tmpTxt.replace(/\./g, '').trim();
        if (txt.trim() !== '') {
          this.tempText = txt;
        }
      }
    });
  }

  ngOnInit(): void {}

  startService() {
    this.recogText = '';
    this.tempText = '';
    this.service.text = '';
    this.service.tempWords = '';
    this.isRecording = true;
    this.service.start();
  }

  stopService() {
    this.isRecording = false;
    this.service.stop();
    this.clearText();
  }

  clearText() {
    this.service.text = '';
  }
}
