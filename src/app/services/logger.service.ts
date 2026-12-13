import { Injectable } from '@angular/core';

@Injectable()

export class LoggerService {

  constructor() { }
  printWarning(msg: String) {
    console.log("warning>>>>>>>>>>>>>>.....");
  }


}
