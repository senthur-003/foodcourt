declare global {
    var IminPrinter: any; // Or a more specific type if known
    function printReceipt(): void;
  }