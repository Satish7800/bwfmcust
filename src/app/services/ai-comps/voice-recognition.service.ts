import { EventEmitter, Injectable, Output } from '@angular/core';
declare var webkitSpeechRecognition: any;

@Injectable({
  providedIn: 'root',
})
export class VoiceRecognitionService {
  @Output() gotText: EventEmitter<any> = new EventEmitter<any>();
  @Output() gotTempText: EventEmitter<any> = new EventEmitter<any>();
  recognition = null;
  isStoppedSpeechRecog = false;
  text = '';
  tempWords;

  constructor() {}

  init() {
    this.recognition = new webkitSpeechRecognition();
    this.recognition.interimResults = true;
    this.recognition.lang = 'en-US';

    this.recognition.addEventListener('result', (e) => {
      const transcript = Array.from(e.results)
        .map((result) => result[0])
        .map((result) => result.transcript)
        .join('');
      this.tempWords = transcript;
      this.gotTempText.emit(transcript);
      // console.log(transcript);
    });
  }

  start() {
    try {
      this.init();
      this.isStoppedSpeechRecog = false;
      this.recognition.start();
      console.log('Speech recognition started');
      this.recognition.addEventListener('end', (condition) => {
        if (this.isStoppedSpeechRecog) {
          this.recognition.stop();
          console.log('End speech recognition');
        } else {
          this.wordConcat();
          this.recognition.start();
        }
      });
    } catch (error) {
      console.log(error);
    }
  }

  stop() {
    this.isStoppedSpeechRecog = true;
    this.wordConcat();
    this.recognition.stop();
    this.recognition = null;
    console.log('End speech recognition');
  }

  wordConcat() {
    this.text = this.text + ' ' + this.tempWords + '.';
    this.tempWords = '';
    this.gotText.emit(this.text);
  }
}
