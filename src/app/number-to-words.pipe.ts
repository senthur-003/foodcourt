import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'numberToWords'
})
export class NumberToWordsPipe implements PipeTransform {

  transform(num: number | null | undefined): string {
    if (num === null || num === undefined) {
      return ''; // Handle null/undefined input gracefully
    }
    if (num === 0) {
      return 'zero';
    }

    const units = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    const teens = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
    const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];
    const scales = ['', 'thousand', 'million', 'billion', 'trillion', 'quadrillion', 'quintillion', 'sextillion', 'septillion', 'octillion', 'nonillion', 'decillion'];

    let words = '';

    if (num < 0) {
      words += 'minus ';
      num = Math.abs(num);
    }

    const integerPart = Math.floor(num);
    const decimalPart = num % 1;

    let integerWords = '';
    let i = 0;

    if (integerPart === 0) {
      integerWords = 'zero';
    } else {
      let tempNum = integerPart;
      while (tempNum > 0) {
        const chunk = tempNum % 1000;
        if (chunk !== 0) {
          integerWords = this.convertChunkToWords(chunk) + ' ' + scales[i] + ' ' + integerWords;
        }
        tempNum = Math.floor(tempNum / 1000);
        i++;
      }
    }

    words += integerWords.trim();

    if (decimalPart > 0) {
        const decimalStr = (Math.round(decimalPart * 100) / 100).toFixed(2).split('.')[1];
        if (parseInt(decimalStr, 10) > 0) {
            words += ' point';
            for (const digit of decimalStr) {
                words += ' ' + units[parseInt(digit, 10)];
            }
        }
    }

    return words.trim().replace(/\s+/g, ' ');
  }

  // Helper function within the pipe class
  private convertChunkToWords(chunk: number): string {
    const units = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    const teens = ['ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
    const tens = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

    let chunkWords = '';

    const hundred = Math.floor(chunk / 100);
    const remainder = chunk % 100;

    if (hundred > 0) {
      chunkWords += units[hundred] + ' hundred';
    }

    if (remainder > 0) {
      if (hundred > 0) {
        chunkWords += ' ';
      }
      if (remainder < 10) {
        chunkWords += units[remainder];
      } else if (remainder >= 10 && remainder < 20) {
        chunkWords += teens[remainder - 10];
      } else {
        const tensDigit = Math.floor(remainder / 10);
        const unitsDigit = remainder % 10;
        chunkWords += tens[tensDigit];
        if (unitsDigit > 0) {
          chunkWords += '-' + units[unitsDigit];
        }
      }
    }
    return chunkWords.trim();
  }
}