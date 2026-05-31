import { useState } from "react";
import "./App.css";

type TransactionRow = {
  amountExcludingFees: string;
  vendorName: string;
  internationalFees: string;
};

function App() {
  const [step, setStep] = useState(1);

  const [customerNumber, setCustomerNumber] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [emailValidation, setEmailValidation] = useState("");

  const [cardNumber, setCardNumber] = useState("");
  const [transactions, setTransactions] = useState<TransactionRow[]>([
    {
      amountExcludingFees: "",
      vendorName: "",
      internationalFees: "",
    },
  ]);

  const [message, setMessage] = useState("");

  const handleEmailValidationChange = (value: string) => {
    setEmailValidation(value);

    if (value === "Yes") {
      alert("Email validation completed in external system.");
    }
  };

  const handleNext = () => {
    setMessage("");

    if (!customerNumber || !accountNumber) {
      setMessage("Please enter Customer Number and Account Number");
      return;
    }

    if (!/^\d{8}$/.test(customerNumber)) {
      setMessage("Customer Number must be exactly 8 digits");
      return;
    }

    if (!/^\d{10}$/.test(accountNumber)) {
      setMessage("Account Number must be exactly 10 digits");
      return;
    }

    if (!emailValidation) {
      setMessage("Please select Email Validation option");
      return;
    }

    setStep(2);
  };

  const updateTransaction = (
    index: number,
    field: keyof TransactionRow,
    value: string
  ) => {
    const updatedRows = [...transactions];

    if (field === "amountExcludingFees" || field === "internationalFees") {
      updatedRows[index][field] = value.replace(/[^0-9.]/g, "");
    } else {
      updatedRows[index][field] = value;
    }

    setTransactions(updatedRows);
  };

  const addTransactionRow = () => {
    setTransactions([
      ...transactions,
      {
        amountExcludingFees: "",
        vendorName: "",
        internationalFees: "",
      },
    ]);
  };

  const removeTransactionRow = (index: number) => {
    if (transactions.length === 1) {
      setMessage("At least one transaction row is required");
      return;
    }

    setTransactions(transactions.filter((_, rowIndex) => rowIndex !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");

    if (!cardNumber) {
      setMessage("Please enter Card Number");
      return;
    }

    if (!/^\d{16}$/.test(cardNumber)) {
      setMessage("Card Number must be exactly 16 digits");
      return;
    }

    if (transactions.length < 1) {
      setMessage("At least one transaction row is required");
      return;
    }

    const hasValidTransaction = transactions.some(
      (row) =>
        row.amountExcludingFees.trim() !== "" &&
        row.vendorName.trim() !== "" &&
        row.internationalFees.trim() !== ""
    );

    if (!hasValidTransaction) {
      setMessage(
        "Please enter at least one complete transaction row before submitting"
      );
      return;
    }

    setMessage("Dispute submitted successfully.");
  };

  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "50px auto",
        padding: "40px",
        border: "1px solid #ddd",
        borderRadius: "8px",
        fontFamily: "Arial",
        backgroundColor: "#fff",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ marginBottom: "10px" }}>Dispute Capture</h2>

      <div style={{ marginBottom: "35px", color: "#666" }}>
        Step {step} of 2
      </div>

      {step === 1 && (
        <>
          <h3 style={{ marginBottom: "25px" }}>Customer Details</h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "180px 1fr",
              alignItems: "center",
              gap: "30px",
              marginBottom: "24px",
            }}
          >
            <label style={{ fontWeight: "bold" }}>Customer Number</label>

            <input
              type="text"
              value={customerNumber}
              maxLength={8}
              onChange={(e) =>
                setCustomerNumber(e.target.value.replace(/\D/g, ""))
              }
              placeholder="Enter 8 digit customer number"
              style={inputStyle}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "180px 1fr",
              alignItems: "center",
              gap: "30px",
              marginBottom: "24px",
            }}
          >
            <label style={{ fontWeight: "bold" }}>Account Number</label>

            <input
              type="text"
              value={accountNumber}
              maxLength={10}
              onChange={(e) =>
                setAccountNumber(e.target.value.replace(/\D/g, ""))
              }
              placeholder="Enter 10 digit account number"
              style={inputStyle}
            />
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "180px 1fr",
              alignItems: "center",
              gap: "30px",
              marginBottom: "24px",
            }}
          >
            <label style={{ fontWeight: "bold" }}>Email Validation</label>

            <div>
              <label style={{ marginRight: "30px" }}>
                <input
                  type="radio"
                  name="emailValidation"
                  value="Yes"
                  checked={emailValidation === "Yes"}
                  onChange={(e) =>
                    handleEmailValidationChange(e.target.value)
                  }
                />{" "}
                Yes
              </label>

              <label>
                <input
                  type="radio"
                  name="emailValidation"
                  value="No"
                  checked={emailValidation === "No"}
                  onChange={(e) =>
                    handleEmailValidationChange(e.target.value)
                  }
                />{" "}
                No
              </label>
            </div>
          </div>

          <button type="button" onClick={handleNext} style={primaryButtonStyle}>
            Next
          </button>
        </>
      )}

      {step === 2 && (
        <form onSubmit={handleSubmit}>
          <h3 style={{ marginBottom: "25px" }}>Account Information</h3>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "180px 1fr",
              alignItems: "center",
              gap: "30px",
              marginBottom: "30px",
            }}
          >
            <label style={{ fontWeight: "bold" }}>Card Number</label>

            <input
              type="text"
              value={cardNumber}
              maxLength={16}
              onChange={(e) =>
                setCardNumber(e.target.value.replace(/\D/g, ""))
              }
              placeholder="Enter 16 digit card number"
              style={inputStyle}
            />
          </div>

          <h3 style={{ marginBottom: "15px" }}>Transaction Details</h3>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginBottom: "20px",
            }}
          >
            <thead>
              <tr>
                <th style={tableHeaderStyle}>Amount Excluding Fees</th>
                <th style={tableHeaderStyle}>Name of the Vendor</th>
                <th style={tableHeaderStyle}>International Fees</th>
                <th style={tableHeaderStyle}>Action</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((row, index) => (
                <tr key={index}>
                  <td style={tableCellStyle}>
                    <input
                      type="text"
                      value={row.amountExcludingFees}
                      onChange={(e) =>
                        updateTransaction(
                          index,
                          "amountExcludingFees",
                          e.target.value
                        )
                      }
                      placeholder="Amount"
                      style={inputStyle}
                    />
                  </td>

                  <td style={tableCellStyle}>
                    <input
                      type="text"
                      value={row.vendorName}
                      onChange={(e) =>
                        updateTransaction(index, "vendorName", e.target.value)
                      }
                      placeholder="Vendor name"
                      style={inputStyle}
                    />
                  </td>

                  <td style={tableCellStyle}>
                    <input
                      type="text"
                      value={row.internationalFees}
                      onChange={(e) =>
                        updateTransaction(
                          index,
                          "internationalFees",
                          e.target.value
                        )
                      }
                      placeholder="Fees"
                      style={inputStyle}
                    />
                  </td>

                  <td style={tableCellStyle}>
                    <button
                      type="button"
                      onClick={() => removeTransactionRow(index)}
                      style={secondaryButtonStyle}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <button
            type="button"
            onClick={addTransactionRow}
            style={secondaryButtonStyle}
          >
            Add Row
          </button>

          <div style={{ marginTop: "30px" }}>
            <button
              type="button"
              onClick={() => {
                setMessage("");
                setStep(1);
              }}
              style={{ ...secondaryButtonStyle, marginRight: "15px" }}
            >
              Back
            </button>

            <button type="submit" style={primaryButtonStyle}>
              Submit
            </button>
          </div>
        </form>
      )}

      {message && (
        <div
          style={{
            marginTop: "25px",
            padding: "12px",
            backgroundColor: message.includes("successfully")
              ? "#e6f4ea"
              : "#fdecea",
            borderRadius: "4px",
            border: message.includes("successfully")
              ? "1px solid #b7dfc2"
              : "1px solid #f5c2c7",
          }}
        >
          {message}
        </div>
      )}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px",
  boxSizing: "border-box",
  border: "1px solid #ccc",
  borderRadius: "4px",
  fontSize: "14px",
};

const primaryButtonStyle: React.CSSProperties = {
  width: "120px",
  padding: "12px 20px",
  backgroundColor: "#0078d4",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "14px",
};

const secondaryButtonStyle: React.CSSProperties = {
  padding: "10px 16px",
  backgroundColor: "#f3f2f1",
  color: "#323130",
  border: "1px solid #ccc",
  borderRadius: "4px",
  cursor: "pointer",
  fontSize: "14px",
};

const tableHeaderStyle: React.CSSProperties = {
  border: "1px solid #ddd",
  padding: "12px",
  textAlign: "left",
  backgroundColor: "#f3f2f1",
};

const tableCellStyle: React.CSSProperties = {
  border: "1px solid #ddd",
  padding: "10px",
};

export default App;