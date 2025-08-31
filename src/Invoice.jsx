import React, { useState } from "react";
import { FaQrcode } from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { FaPhoneAlt } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";

import "./Invoice.css";

const Invoice = () => {
  const [isEditing, setIsEditing] = useState(true);
  const [items, setItems] = useState([
    {
      id: 1,
      sn: 1,
      description: "Chandani Embroidered Salwar Suit (Pink)",
      size: "S, M, L, XL",
      hsn: "6204",
      qty: 24.0,
      unit: "PCS",
      price: 1895.0,
      amount: 45476.0,
    },
    {
      id: 2,
      sn: 2,
      description: "Traditional Silk Cotton Suit (Blue)",
      size: "M, L, XL",
      hsn: "6204",
      qty: 12.0,
      unit: "PCS",
      price: 2050.0,
      amount: 24600.0,
    },
    {
      id: 3,
      sn: 3,
      description: "Designer Palazzo Suit (Mint Green)",
      size: "S, M, L",
      hsn: "6204",
      qty: 18.0,
      unit: "PCS",
      price: 2190.0,
      amount: 39420.0,
    },
    {
      id: 4,
      sn: 4,
      description: "Heavy Work Punjabi Suit (Maroon)",
      size: "M, L, XL",
      hsn: "6204",
      qty: 6.0,
      unit: "PCS",
      price: 2399.0,
      amount: 14394.0,
    },
    {
      id: 5,
      sn: 5,
      description: "Printed Cotton Daily Wear Suit (Yellow)",
      size: "XS, S, M, L, XL",
      hsn: "6204",
      qty: 30.0,
      unit: "PCS",
      price: 999.0,
      amount: 29970.0,
    },
  ]);

  const updateItem = (id, field, value) => {
    setItems(
      items.map((item) => {
        if (item.id === id) {
          const updatedItem = { ...item, [field]: value };
          if (field === "qty" || field === "price") {
            updatedItem.amount =
              parseFloat(updatedItem.qty || 0) *
              parseFloat(updatedItem.price || 0);
          }
          return updatedItem;
        }
        return item;
      })
    );
  };

  const addRow = () => {
    const newId = Math.max(...items.map((item) => item.id)) + 1;
    const newItem = {
      id: newId,
      sn: items.length + 1,
      description: "",
      size: "",
      hsn: "",
      qty: 0,
      unit: "PCS",
      price: 0,
      amount: 0,
    };
    setItems([...items, newItem]);
  };

  const removeRow = (id) => {
    if (items.length > 1) {
      setItems(
        items
          .filter((item) => item.id !== id)
          .map((item, index) => ({
            ...item,
            sn: index + 1,
          }))
      );
    }
  };

  const totalQty = items.reduce(
    (sum, item) => sum + parseFloat(item.qty || 0),
    0
  );
  const totalAmount = items.reduce(
    (sum, item) => sum + parseFloat(item.amount || 0),
    0
  );
  const discount = totalAmount * 0.1;
  const taxableAmount = totalAmount - discount;
  const sgst = taxableAmount * 0.06;
  const cgst = taxableAmount * 0.06;
  const grandTotal = taxableAmount + sgst + cgst - 0.08;

  const numberToWords = (num) => {
    if (num === 0) return "Zero";

    const ones = [
      "",
      "One",
      "Two",
      "Three",
      "Four",
      "Five",
      "Six",
      "Seven",
      "Eight",
      "Nine",
    ];
    const teens = [
      "Ten",
      "Eleven",
      "Twelve",
      "Thirteen",
      "Fourteen",
      "Fifteen",
      "Sixteen",
      "Seventeen",
      "Eighteen",
      "Nineteen",
    ];
    const tens = [
      "",
      "",
      "Twenty",
      "Thirty",
      "Forty",
      "Fifty",
      "Sixty",
      "Seventy",
      "Eighty",
      "Ninety",
    ];

    const convertHundreds = (n) => {
      let result = "";
      if (n >= 100) {
        result += ones[Math.floor(n / 100)] + " Hundred ";
        n %= 100;
      }
      if (n >= 20) {
        result += tens[Math.floor(n / 10)] + " ";
        n %= 10;
      } else if (n >= 10) {
        result += teens[n - 10] + " ";
        return result;
      }
      if (n > 0) {
        result += ones[n] + " ";
      }
      return result;
    };

    // Round to nearest integer
    num = Math.round(num);

    let result = "";

    if (num >= 10000000) {
      // Crores
      const crores = Math.floor(num / 10000000);
      result += convertHundreds(crores) + "Crore ";
      num %= 10000000;
    }

    if (num >= 100000) {
      // Lakhs
      const lakhs = Math.floor(num / 100000);
      result += convertHundreds(lakhs) + "Lakh ";
      num %= 100000;
    }

    if (num >= 1000) {
      // Thousands
      const thousands = Math.floor(num / 1000);
      result += convertHundreds(thousands) + "Thousand ";
      num %= 1000;
    }

    if (num > 0) {
      result += convertHundreds(num);
    }

    return result.trim();
  };

  const amountInWords = numberToWords(grandTotal) + " Only";

  const handleSave = () => {
    setIsEditing(false);
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <div className="invoice-container">
        {/* Header */}
        <div className="header">
          <h1>MAHAKALI ETHNIC COLLECTION</h1>
          <div className="header-info">
            <FaLocationDot style={{ marginRight: "5px" }} />
            Shop No. 25, Indore, MP - 452001
            <FaPhoneAlt style={{ marginLeft: "10px", marginRight: "5px" }} />
            9980304893
            <FaEnvelope style={{ marginLeft: "10px", marginRight: "5px" }} />
            mahakali.ethnic@gmail.com
            <br />
            <b>GSTIN:</b> 23AAFCS8751Q1ZZ
          </div>
          <div className="logo">Mec</div>
          <div className="tax-invoice-badge">TAX INVOICE</div>
        </div>

        {/* Invoice Details */}
        <div className="invoice-details">
          <div className="invoice-row">
            <div>
              <span>
                <strong>Invoice No.:</strong> ME/2025-24/256
              </span>
              <span>
                <strong>Place of Supply:</strong> Madhya Pradesh (23)
              </span>
            </div>
          </div>
          <div className="invoice-row">
            <div>
              <span>
                <strong>Dated:</strong> 15-09-2023
              </span>
              <span>
                <strong>Reverse Charge:</strong> N
              </span>
            </div>
          </div>
        </div>

        {/* Billing and Shipping */}
        <div className="billing-shipping">
          <div className="billing-info">
            <h3>Billed to:</h3>
            <p>
              <strong>Fashion Paradise</strong>
            </p>
            <p>32, New Market, Bhopal, MP - 452001</p>
            <p>
              <span>GSTIN / UIN :</span> 23AARCFT6216TZ7
            </p>
          </div>
          <div className="shipping-info">
            <h3>Shipped to:</h3>
            <p>
              <strong>Fashion Paradise</strong>
            </p>
            <p>32, New Market, Bhopal, MP - 452001</p>
            <p>
              <span>GSTIN / UIN :</span> 23AARCFT6216TZ7
            </p>
          </div>
        </div>

        {/* Goods Table */}
        <table className="goods-table">
          <thead>
            <tr>
              <th>S.N.</th>
              <th>DESCRIPTION OF GOODS</th>
              <th>SIZE</th>
              <th>HSN/SAC</th>
              <th>QTY</th>
              <th>UNIT</th>
              <th>PRICE</th>
              <th>AMOUNT(₹)</th>
              {isEditing && <th>Action</th>}
            </tr>
          </thead>
          <tbody>
            {items.map((item, index) => (
              <tr
                key={item.id}
                style={index % 2 === 1 ? { background: "#f8f9fa" } : {}}
              >
                <td>
                  {isEditing ? (
                    <input
                      type="number"
                      value={item.sn}
                      onChange={(e) =>
                        updateItem(item.id, "sn", parseInt(e.target.value) || 0)
                      }
                    />
                  ) : (
                    item.sn
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="text"
                      value={item.description}
                      onChange={(e) =>
                        updateItem(item.id, "description", e.target.value)
                      }
                    />
                  ) : (
                    item.description
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="text"
                      value={item.size}
                      onChange={(e) =>
                        updateItem(item.id, "size", e.target.value)
                      }
                    />
                  ) : (
                    item.size
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="text"
                      value={item.hsn}
                      onChange={(e) =>
                        updateItem(item.id, "hsn", e.target.value)
                      }
                    />
                  ) : (
                    item.hsn
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="number"
                      value={item.qty}
                      onChange={(e) =>
                        updateItem(
                          item.id,
                          "qty",
                          parseFloat(e.target.value) || 0
                        )
                      }
                      step="0.01"
                    />
                  ) : (
                    item.qty.toFixed(2)
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="text"
                      value={item.unit}
                      onChange={(e) =>
                        updateItem(item.id, "unit", e.target.value)
                      }
                    />
                  ) : (
                    item.unit
                  )}
                </td>
                <td>
                  {isEditing ? (
                    <input
                      type="number"
                      value={item.price}
                      onChange={(e) =>
                        updateItem(
                          item.id,
                          "price",
                          parseFloat(e.target.value) || 0
                        )
                      }
                      step="0.01"
                    />
                  ) : (
                    item.price.toFixed(2)
                  )}
                </td>
                <td>{item.amount.toFixed(2)}</td>
                {isEditing && (
                  <td>
                    <button
                      onClick={() => removeRow(item.id)}
                      className="remove-button"
                      disabled={items.length === 1}
                    >
                      Remove
                    </button>
                  </td>
                )}
              </tr>
            ))}
            <tr
              style={{
                background: "#f4f5f7",
                fontWeight: "bold",
                color: "#2a5783",
              }}
            >
              <td
                colSpan={isEditing ? 4 : 4}
                style={{ textAlign: "right", paddingRight: "20px" }}
              >
                Total
              </td>
              <td>{totalQty.toFixed(2)}</td>
              <td>PCS</td>
              <td></td>
              <td>₹{totalAmount.toFixed(2)}</td>
              {isEditing && <td></td>}
            </tr>
          </tbody>
        </table>

        {isEditing && (
          <button onClick={addRow} className="add-row-button">
            Add Row
          </button>
        )}

        <hr className="underline" />

        {/* Totals Section */}
        <div className="totals-section">
          <div className="invoice-summary">
            <h3>Invoice Summary</h3>
            <div className="summary-content">
              <div className="summary-row">
                <span>Less Discount :</span>
                <span>@ 10 % : {discount.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Add SGST :</span>
                <span>@ 6.00 % : {sgst.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Add CGST :</span>
                <span>@ 6.00 % : {cgst.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Less Rounded Off :</span>
                <span>(-) 0.08</span>
              </div>
              <div className="summary-row total">
                <span>Grand Total</span>
                <span>₹ {grandTotal.toFixed(2)}</span>
              </div>
            </div>
            <div className="amount-in-words">{amountInWords}</div>
          </div>

          <div className="tax-summary">
            <h3>Tax Summary</h3>
            <div className="summary-content">
              <table style={{ width: "100%", fontSize: "11px" }}>
                <thead>
                  <tr style={{ background: "#f8f9fa" }}>
                    <th>Tax Rate</th>
                    <th>Taxable</th>
                    <th>CGST</th>
                    <th>SGST</th>
                    <th>Total Tax</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ textAlign: "center" }}>12%</td>
                    <td>{taxableAmount.toFixed(2)}</td>
                    <td>{cgst.toFixed(2)}</td>
                    <td>{sgst.toFixed(2)}</td>
                    <td>{(cgst + sgst).toFixed(2)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="clearfix">
              <div className="bank-details">
                <strong>🏦 Bank Details</strong>
                <br />
                <span>Name:</span> MAHAKALI ETHNIC COLLECTION
                <br />
                <span>A/C:</span> 1234567890123456
                <br />
                <span>IFSC:</span> SBIN0012345
                <br />
                <span>Bank:</span> State Bank of India
                <br />
                <span>Branch:</span> M.G. Road, Indore
              </div>
              <div className="qr-code">
                <div>
                  <FaQrcode
                    style={{
                      fontSize: "60px",
                      color: "black",
                      marginBottom: "10px",
                    }}
                  />
                  <br />
                  Scan to pay via UPI
                  <br />
                  mahakali.ethnic@paytm
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Terms and Conditions */}
        <div className="main-footer">
          <div className="terms-section">
            <h3>
              <u>Terms & Conditions:</u>
            </h3>
            <div className="terms-list">
              <ol>
                <li>E.& O.E.</li>
                <li>Goods once sold will not be taken back.</li>
                <li>
                  Interest @ 18% p.a. will be charged if the payment is not made
                  within the due date.
                </li>
                <li>
                  All disputes are subject to Indore, Madhya Pradesh
                  Jurisdiction only.
                </li>
                <li>
                  Returns accepted only within 7 days of delivery with original
                  packaging.
                </li>
              </ol>
            </div>
          </div>

          {/* Signature Section */}
          <div className="signature-section">
            <div className="signature-box1">
              <strong>Receiver's Signature:</strong>
              <div className="signature-line"></div>
              <p style={{ marginTop: "10px", fontStyle: "italic" }}>
                I/We hereby confirm that I/we have received the goods as per the
                invoice.
              </p>
              <p style={{ marginTop: "15px" }}>
                <strong>For MAHAKALI ETHNIC COLLECTION</strong>
              </p>
            </div>
            <div className="signature-box2">
              <strong>Authorised Signatory</strong>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-buttons">
          {isEditing ? (
            <button onClick={handleSave} className="save-button">
              Save Invoice
            </button>
          ) : (
            <button onClick={handleEdit} className="edit-button">
              Edit Invoice
            </button>
          )}
          <button onClick={handlePrint} className="print-button">
            Print Invoice
          </button>
        </div>
      </div>
    </>
  );
};

export default Invoice;
