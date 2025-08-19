"use client"
import React from 'react';

const App = () => {
  // Calculate pay period dates (last Friday was August 15, 2025)
  const payDate = new Date('2025-08-15');
  const payPeriodEnd = new Date('2025-08-15');
  const payPeriodStart = new Date('2025-08-09');
  
  // Payroll calculations
  const grossPay = 1000.00;
  const federalTaxRate = 0.22; // 22% federal tax bracket
  const stateTaxRate = 0.0685; // NY state tax rate
  const socialSecurityRate = 0.062; // 6.2%
  const medicareRate = 0.0145; // 1.45%
  const healthInsurance = 45.00; // Weekly health insurance
  const retirement401k = 60.00; // 6% contribution
  
  const federalTax = grossPay * federalTaxRate;
  const stateTax = grossPay * stateTaxRate;
  const socialSecurity = grossPay * socialSecurityRate;
  const medicare = grossPay * medicareRate;
  
  const totalDeductions = federalTax + stateTax + socialSecurity + medicare + healthInsurance + retirement401k;
  const netPay = grossPay - totalDeductions;
  
  // YTD calculations (assuming this is week 33 of the year)
  const ytdGross = grossPay * 33;
  const ytdFederalTax = federalTax * 33;
  const ytdStateTax = stateTax * 33;
  const ytdSocialSecurity = socialSecurity * 33;
  const ytdMedicare = medicare * 33;
  const ytdHealthInsurance = healthInsurance * 33;
  const ytd401k = retirement401k * 33;
  const ytdTotalDeductions = totalDeductions * 33;
  const ytdNetPay = netPay * 33;

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  return (
    <>
      <style>{`
        @media print {
          @page {
            margin: 0;
            size: A4;
          }
          
          body {
            margin: 0.5in;
            padding: 0;
            font-size: 12px;
            line-height: 1.4;
            color: #000 !important;
            background: white !important;
          }
          
          * {
            -webkit-print-color-adjust: exact !important;
            color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          
          .print-container {
            max-width: none !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0.5in !important;
            box-shadow: none !important;
            border: none !important;
            background: white !important;
          }
          
          .print-no-break {
            page-break-inside: avoid;
            break-inside: avoid;
          }
          
          .print-table {
            border-collapse: collapse !important;
            width: 100% !important;
          }
          
          .print-table th,
          .print-table td {
            border: 1px solid #000 !important;
            padding: 8px !important;
            font-size: 11px !important;
          }
          
          .print-header {
            border-bottom: 2px solid #000 !important;
          }
          
          .print-section-header {
            background-color: #f0f0f0 !important;
            font-weight: bold !important;
          }
          
          .print-total {
            background-color: #e8f5e8 !important;
            font-weight: bold !important;
            font-size: 12px !important;
          }
          
          .no-print {
            display: none !important;
          }
        }
        
        @media screen {
          .print-button {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1000;
            background: #3b82f6;
            color: white;
            border: none;
            padding: 12px 24px;
            border-radius: 6px;
            font-weight: 500;
            cursor: pointer;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
          }
          
          .print-button:hover {
            background: #2563eb;
          }
        }
      `}</style>
      
      <button 
        className="print-button no-print"
        onClick={() => window.print()}
      >
        Print Paystub
      </button>
      
      <div className="no-print" style={{marginBottom: '20px', padding: '15px', backgroundColor: '#f0f9ff', border: '1px solid #3b82f6', borderRadius: '6px'}}>
        <h3 style={{margin: '0 0 10px 0', color: '#1e40af'}}>For Clean Printing (No Headers/Footers):</h3>
        <p style={{margin: '5px 0', fontSize: '14px'}}><strong>Chrome/Edge:</strong> In print dialog → More settings → Uncheck &quot;Headers and footers&quot;</p>
        <p style={{margin: '5px 0', fontSize: '14px'}}><strong>Firefox:</strong> In print dialog → Page Setup → Set Headers &amp; Footers to &quot;Blank&quot;</p>
        <p style={{margin: '5px 0', fontSize: '14px'}}><strong>Safari:</strong> In print dialog → Uncheck &quot;Print headers and footers&quot;</p>
      </div>
      
      <div className="max-w-4xl mx-auto p-8 bg-white shadow-lg border print-container relative">
        {/* Watermark */}
        <div 
          className="absolute inset-0 flex items-center justify-center pointer-events-none z-10"
          style={{
            transform: 'rotate(-45deg)',
            fontSize: '72px',
            fontWeight: 'bold',
            color: 'rgba(128, 128, 128, 0.15)',
            textShadow: '2px 2px 4px rgba(0,0,0,0.1)',
            userSelect: 'none',
            letterSpacing: '8px'
          }}
        >
          PREVIEW ONLY
        </div>
        
        {/* Header */}
        <div className="border-b-2 border-gray-800 pb-4 mb-6 print-header print-no-break">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-black">FUTURA MEDIA LLC</h1>
              <div className="text-sm text-gray-600 mt-2">
                <p>4701 Meridian Ave</p>
                <p>Miami Beach, FL 33140</p>
                <p>Phone: (786) 330-3845</p>
              </div>
            </div>
            <div className="text-right">
              <h2 className="text-xl font-semibold text-black">EARNINGS STATEMENT</h2>
              <div className="text-sm text-gray-600 mt-2">
                <p><strong>Pay Date:</strong> 08/15/2025</p>
                <p><strong>Pay Period:</strong> 08/09/2025 - 08/15/2025</p>
              </div>
            </div>
          </div>
        </div>

        {/* Employee Information */}
        <div className="grid grid-cols-2 gap-8 mb-6 print-no-break">
          <div>
            <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-300 pb-1 mb-3">EMPLOYEE INFORMATION</h3>
            <div className="text-sm space-y-1">
              <p><strong>Name:</strong> Jack Anderson</p>
              <p><strong>Employee ID:</strong> FM-2024-0087</p>
              <p><strong>Position:</strong> Software Engineer</p>
              <p><strong>Department:</strong> Engineering</p>
              <p><strong>Hire Date:</strong> 03/15/2024</p>
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-300 pb-1 mb-3">PAY INFORMATION</h3>
            <div className="text-sm space-y-1">
              <p><strong>Pay Frequency:</strong> Weekly</p>
              <p><strong>Pay Method:</strong> Direct Deposit</p>
              <p><strong>Account:</strong> ****5847</p>
              <p><strong>Bank:</strong> Wells Fargo</p>
              <p><strong>Hours Worked:</strong> 40.00</p>
              <p><strong>Rate:</strong> $25.00/hour</p>
            </div>
          </div>
        </div>

        {/* Earnings and Deductions Table */}
        <div className="border border-gray-300 print-no-break">
          <table className="w-full text-sm print-table">
            <thead>
              <tr className="bg-gray-100">
                <th className="text-left p-3 font-semibold border-b border-gray-300">DESCRIPTION</th>
                <th className="text-right p-3 font-semibold border-b border-gray-300">CURRENT</th>
                <th className="text-right p-3 font-semibold border-b border-gray-300">YEAR TO DATE</th>
              </tr>
            </thead>
            <tbody>
              {/* Earnings Section */}
              <tr className="bg-gray-50 print-section-header">
                <td colSpan="3" className="p-2 font-semibold text-gray-700 bg-gray-200">EARNINGS</td>
              </tr>
              <tr>
                <td className="p-3 border-b border-gray-200">Regular Pay (40.00 hrs @ $25.00)</td>
                <td className="p-3 text-right border-b border-gray-200">{formatCurrency(grossPay)}</td>
                <td className="p-3 text-right border-b border-gray-200">{formatCurrency(ytdGross)}</td>
              </tr>
              <tr className="bg-gray-50 font-semibold print-section-header">
                <td className="p-3 border-b border-gray-300">GROSS PAY</td>
                <td className="p-3 text-right border-b border-gray-300">{formatCurrency(grossPay)}</td>
                <td className="p-3 text-right border-b border-gray-300">{formatCurrency(ytdGross)}</td>
              </tr>

              {/* Deductions Section */}
              <tr className="bg-gray-50 print-section-header">
                <td colSpan="3" className="p-2 font-semibold text-gray-700 bg-gray-200">DEDUCTIONS</td>
              </tr>
              <tr>
                <td className="p-3 border-b border-gray-200">Federal Income Tax</td>
                <td className="p-3 text-right border-b border-gray-200">({formatCurrency(federalTax)})</td>
                <td className="p-3 text-right border-b border-gray-200">({formatCurrency(ytdFederalTax)})</td>
              </tr>
              <tr>
                <td className="p-3 border-b border-gray-200">State Income Tax (NY)</td>
                <td className="p-3 text-right border-b border-gray-200">({formatCurrency(stateTax)})</td>
                <td className="p-3 text-right border-b border-gray-200">({formatCurrency(ytdStateTax)})</td>
              </tr>
              <tr>
                <td className="p-3 border-b border-gray-200">Social Security</td>
                <td className="p-3 text-right border-b border-gray-200">({formatCurrency(socialSecurity)})</td>
                <td className="p-3 text-right border-b border-gray-200">({formatCurrency(ytdSocialSecurity)})</td>
              </tr>
              <tr>
                <td className="p-3 border-b border-gray-200">Medicare</td>
                <td className="p-3 text-right border-b border-gray-200">({formatCurrency(medicare)})</td>
                <td className="p-3 text-right border-b border-gray-200">({formatCurrency(ytdMedicare)})</td>
              </tr>
              <tr>
                <td className="p-3 border-b border-gray-200">Health Insurance</td>
                <td className="p-3 text-right border-b border-gray-200">({formatCurrency(healthInsurance)})</td>
                <td className="p-3 text-right border-b border-gray-200">({formatCurrency(ytdHealthInsurance)})</td>
              </tr>
              <tr>
                <td className="p-3 border-b border-gray-200">401(k) Contribution (6%)</td>
                <td className="p-3 text-right border-b border-gray-200">({formatCurrency(retirement401k)})</td>
                <td className="p-3 text-right border-b border-gray-200">({formatCurrency(ytd401k)})</td>
              </tr>
              <tr className="bg-gray-50 font-semibold print-section-header">
                <td className="p-3 border-b border-gray-300">TOTAL DEDUCTIONS</td>
                <td className="p-3 text-right border-b border-gray-300">({formatCurrency(totalDeductions)})</td>
                <td className="p-3 text-right border-b border-gray-300">({formatCurrency(ytdTotalDeductions)})</td>
              </tr>

              {/* Net Pay */}
              <tr className="bg-green-50 font-bold text-lg print-total">
                <td className="p-4 border-b-2 border-gray-400">NET PAY</td>
                <td className="p-4 text-right border-b-2 border-gray-400">{formatCurrency(netPay)}</td>
                <td className="p-4 text-right border-b-2 border-gray-400">{formatCurrency(ytdNetPay)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="mt-6 pt-4 border-t border-gray-300 print-no-break">
          <div className="grid grid-cols-2 gap-8 text-xs text-gray-600">
            <div>
              <p><strong>Questions about your pay?</strong></p>
              <p>Phone: (786) 330-3845</p>
            </div>
            <div className="text-right">
              <p><strong>Direct Deposit Information</strong></p>
              <p>Amount: {formatCurrency(netPay)}</p>
              <p>Deposited to: Wells Fargo ****5847</p>
              <p className="text-xs mt-2 text-gray-500">This document contains confidential information</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;