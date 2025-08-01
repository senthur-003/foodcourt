import { Component, OnInit, ViewChild } from '@angular/core';
import { UtilityService } from '../../services/utility.service';
import { Router } from '@angular/router';
import { PrinterService } from '../../services/printer.service';
import { log } from 'console';
import $ from 'jquery';

declare function printReceipt(): any;

@Component({
  selector: 'app-final-bill',
  templateUrl: './final-bill.component.html',
  styleUrl: './final-bill.component.scss'
})

export class FinalBillComponent {
  paperWidth: number = 80 | 58;
  type: string = 'bill';
  paperCut:string='\x1B[i';

  billData: any = {
    "billno": 16,
    "billdate": "15-04-2025",
    "billtime": "11:03",
    "totQty": "4",
    "totAmt": "180",
    "totGst":"9",
    "billdetails": [
      {
        "sno": 1,
        "shopname": "Too M BITES",
        "productname": "Veg Puffs",
        "qty": 2,
        "amount": 40
      },
      {
        "sno": 2,
        "shopname": "Too M BITES",
        "productname": "Mini Tea",
        "qty": 2,
        "amount": 20
      },
      {
        "sno": 3,
        "shopname": "DOSA HUT",
        "productname": "Pista Dosa",
        "qty": 1,
        "amount": 80
      },
      {
        "sno": 4,
        "shopname": "DOSA HUT",
        "productname": "Regular Tea",
        "qty": 2,
        "amount": 40
      }
    ]
  }

  invoiceData: any[] = [
    {
      "suppliercode": 1,
      "shopname": "Too M BITES",
      "items": [
        {
          "productcode": 12,
          "productname": "Veg Puffs",
          "rate": 20,
          "qty": 2,
          "taxamount": "2.00",
          "amount": 40
        },
        {
          "productcode": 13,
          "productname": "Mini Tea",
          "rate": 10,
          "qty": 2,
          "taxamount": "2.00",
          "amount": 20
        }
      ]
    },
    {
      "suppliercode": 2,
      "shopname": "DOSA HUT",
      "items": [
        {
          "productcode": 14,
          "productname": "Pista Dosa",
          "rate": 80,
          "qty": 1,
          "taxamount": "4.00",
          "amount": 80
        },
        {
          "productcode": 15,
          "productname": "Regular Tea",
          "rate": 20,
          "qty": 2,
          "taxamount": "1.90",
          "amount": 40
        }
      ]
    }
  ]

  constructor(private printerService: PrinterService) { }





 printDivContent(divId: string): void {
  const printContents: string | undefined = $(`#${divId}`).html();
  if (printContents) {
    const originalContents: string | undefined = $('body').html();
    $('body').html(printContents);
    window.print();
    $('body').html(originalContents);
  }
 }

  billPrint() {
    this.printDivContent('PrintContent');
  }
 


  generatePrintHtml(index:number): string {
    // Ensure all dynamic data is correctly interpolated using ${this.billData.property}
    // const PAPER_CUT_COMMAND_PLACEHOLDER = '\x1D\x56\x41\x00';
    const PAPER_CUT_COMMAND_PLACEHOLDER = '\x1D\x56\x00';
    return `
    <!DOCTYPE html>
      <html>
      <head>
        <title>Token Print</title>
        <style>
          /* Basic reset for printing */
          html, body {
            padding: 0;
            margin: 0;
            font-family: 'Arial Normal', 'Arial';
            font-size: 14px; /* Default font size for the document */
            color: #333;
          }
          /* Set the width for the print content */
          .print-container {
            width: ${this.paperWidth};
            margin: 0 auto; /* Center the content on the paper */
            box-sizing: border-box; /* Include padding in the width calculation */
          }
          h4 {
            text-align: center;
            padding-top: 10px;
            font-size: 28px;
            font-weight: 700;
            margin: 0 0 15px 0; /* Adjust margin for headings */
          }
          table {
            width: 100%; /* Make tables take full width of the container */
            border-collapse: collapse; /* Remove space between table cells */
            margin-bottom: 15px;
          }
          table td, table th {
            padding: 8px 5px; /* Padding inside cells */
            vertical-align: top;
            text-align: left; /* Default text alignment */
          }
          .header-table td {
            width: 33.33%; /* Distribute width evenly for header details */
            text-align: center; /* Center text for header details */
            font-size: 14px;
          }
          .item-table th, .item-table td {
            font-size: 14px;
            text-align: center; /* Center text for item details */
          }
          .item-table th:nth-child(1), .item-table td:nth-child(1) { width: 40%; text-align: left; } /* Particulars */
          .item-table th:nth-child(2), .item-table td:nth-child(2) { width: 20%; } /* Qty */
          .item-table th:nth-child(3), .item-table td:nth-child(3) { width: 40%; text-align: right; } /* Amount */

          .separator {
            border-top: 1px double #000;
            border-bottom: 1px double #000;
            margin: 15px 0;
            padding: 10px 0;
            text-align: center;
            font-size: 14px;
            font-weight: 500;
          }
          .thank-you {
            margin: 10px;
            font-size: 18px; /* Larger font for thank you message */
            font-weight: 500;
            text-align: center;
          }
          /* Ensure no page breaks inside critical elements */
          h4, table, .separator {
            page-break-inside: avoid;
          }
        </style>
        <script>
          // This script ensures the print window closes after the print dialog is handled
          window.onafterprint = event => {
            window.close();
          };
        </script>
      </head>
      <body>
        <div class="print-container">
          <h4 style="font-size: 14px; font-weight: 700;">Token</h4>
          <table class="header-table">
            <tbody>
              <tr>
                <td>Token No : ${this.billData.billno}</td>
                <td>Date : ${this.billData.billdate}</td>
                <td>Time : ${this.billData.billtime}</td>
              </tr>
            </tbody>
          </table>
          <table class="item-table">
            <thead>
              <tr>
                <th>Particulars</th>
                <th>Qty</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>${this.billData.billdetails[index].productname}</td>
                <td>${this.billData.billdetails[index].qty}</td>
                <td>${this.billData.billdetails[index].amount}</td>
              </tr>
            </tbody>
          </table>

          <div class="separator">
            <p class="thank-you">Thank you, visit again!</p>
          </div>
        </div>
      </body>
      </html>
    `;
  }



}



