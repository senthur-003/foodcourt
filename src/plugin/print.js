
function printReceipt() {
  // debugger;
  //Instantiate the print plugin
  var IminPrintInstance = new IminPrinter();

  //alert('Printer Initiated');
  //Create a websocket connection
  IminPrintInstance.connect().then(async (isConnect) => {
    // The websocket status is linked
    if (isConnect) {
      // initialize Printer
      IminPrintInstance.initPrinter();
      // getPrinterStatus
      const status = await IminPrintInstance.getPrinterStatus();
      // console.log('Printer status:' + JSON.stringify(status));
      // alert('Printer status:' + JSON.stringify(status));
      // printText

      var node = document.getElementById('PrintContent');

      domtoimage.toJpeg(node).then(function (dataUrl) {

        // IminPrintInstance.printAndFeedPaper(150);
        IminPrintInstance.printSingleBitmap(dataUrl);

      });
      // IminPrintInstance.printAndFeedPaper(250);
      // IminPrintInstance.printText('Test Print from Application');
    }

  })
}

function printReceipt1() {
  //Instantiate the print plugin
  var IminPrintInstance = new IminPrinter();
  //alert('Printer Initiated');
  //Create a websocket connection
  IminPrintInstance.connect().then(async (isConnect) => {
    // The websocket status is linked
    if (isConnect) {
      // initialize Printer
      IminPrintInstance.initPrinter();
      // getPrinterStatus
      const status = await IminPrintInstance.getPrinterStatus();
      // console.log('Printer status:' + JSON.stringify(status));
      // alert('Printer status:' + JSON.stringify(status));
      // printText

      var node = document.getElementById('monthlyprintContent');

      domtoimage.toJpeg(node).then(function (dataUrl) {

        // IminPrintInstance.printAndFeedPaper(150);
        IminPrintInstance.printSingleBitmap(dataUrl);

      });
      // IminPrintInstance.printAndFeedPaper(250);
      // IminPrintInstance.printText('Test Print from Application');
    }

  })
}

// function printText()
// {
//     //Instantiate the print plugin
//   var IminPrintInstance = new IminPrinter();
//   //Create a websocket connection
//   IminPrintInstance.connect().then( async (isConnect) => {
//     // The websocket status is linked
//     if (isConnect) {
//     // initialize Printer
//     IminPrintInstance.initPrinter();
//     // getPrinterStatus
//     const status = await IminPrintInstance.getPrinterStatus();
//     console.log('Printer status:' + JSON.stringify(status));
//     // printText
//     IminPrintInstance.printText('Test Print from Application');
//     }
//   })
// }

