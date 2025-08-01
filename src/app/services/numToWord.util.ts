
export function convertNumberToWords(num: number): string {
    if (num === 0) {
      return 'zero';
    }
  
    const units = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
    const scales = ['', 'Thousand', 'Million', 'Billion', 'Trillion', 'Quadrillion', 'Quintillion', 'Sextillion', 'Septillion', 'Octillion', 'Nonillion', 'Decillion'];
  
    let words = '';
  
    // Handle negative numbers
    if (num < 0) {
      words += 'minus ';
      num = Math.abs(num);
    }
  
    // Handle decimals (optional, but good to include)
    const integerPart = Math.floor(num);
    const decimalPart = num % 1;
  
    let integerWords = '';
    let i = 0;
  
    if (integerPart === 0 && decimalPart === 0) { 
      integerWords = 'zero';
    } else {
      let tempNum = integerPart;
      if (tempNum === 0) { 
          integerWords = 'zero';
      } else {
          while (tempNum > 0) {
              const chunk = tempNum % 1000;
              if (chunk !== 0) {
                  integerWords = convertChunkToWords(chunk) + ' ' + scales[i] + ' ' + integerWords;
              }
              tempNum = Math.floor(tempNum / 1000);
              i++;
          }
      }
    }
  
    words += integerWords.trim();
  
    // Handle decimal part
    if (decimalPart > 0) {
      const decimalStr = (Math.round(decimalPart * 100) / 100).toFixed(2).split('.')[1];
      if (parseInt(decimalStr, 10) > 0) {
          words += ' point';
          for (const digit of decimalStr) {
              words += ' ' + units[parseInt(digit, 10)];
          }
      }
    }

  //   const cleanedStr = words.trim().replace(/\s+/g, ' ');
  //   const words1 = cleanedStr.split(' ');
  //   const capitalizedWords = words1.map(word => {
  //   if (word.length === 0) {
  //     return ''; // Handle empty strings that might result from splitting
  //   }
  //   return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  // });
  //   return capitalizedWords.join(' ');
    return words.trim().replace(/\s+/g, ' '); // Clean up extra spaces
  
    function convertChunkToWords(chunk: number): string {
      let chunkWords = '';
  
      const hundred = Math.floor(chunk / 100);
      const remainder = chunk % 100;
  
      if (hundred > 0) {
        chunkWords += units[hundred] + ' Hundred';
      }
  
      if (remainder > 0) {
        if (hundred > 0) {
          chunkWords += ' and '; // Add 'and' here if you prefer e.g., "one hundred AND twenty"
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