import jsPDF from "jspdf";
import toast from "react-hot-toast";

function DownloadPDF({ data }) {
  if (!data) return null;

  const generatePDF = () => {
    const doc = new jsPDF();

    const today = new Date().toLocaleDateString();

    const formatCurrency = (value) =>
      `₹ ${Math.round(value).toLocaleString()}`;

    const profitPercentage = (
      (data.profit / data.totalInvested) *
      100
    ).toFixed(2);

    // ===== Header =====

    doc.setFillColor(16, 185, 129);
    doc.rect(0, 0, 210, 35, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.text("RuleWise", 20, 18);

    doc.setFontSize(13);
    doc.text("Investment Simulation Report", 20, 28);

    doc.setTextColor(0, 0, 0);

    let y = 50;

    // ===== Investment Details =====

    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Investment Details", 20, y);

    y += 12;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);

    doc.text(`Initial Investment : ${formatCurrency(data.principal)}`, 20, y);

    y += 10;

    doc.text(`Monthly SIP : ${formatCurrency(data.sip)}`, 20, y);

    y += 10;

    doc.text(`Annual Return : ${data.rate}%`, 20, y);

    y += 10;

    doc.text(`Investment Period : ${data.years} Years`, 20, y);

    // ===== Summary =====

    y += 18;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Investment Summary", 20, y);

    y += 12;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(12);

    doc.text(`Total Invested : ${formatCurrency(data.totalInvested)}`, 20, y);

    y += 10;

    doc.text(`Final Value : ${formatCurrency(data.finalAmount)}`, 20, y);

    y += 10;

    doc.text(`Estimated Profit : ${formatCurrency(data.profit)}`, 20, y);

    y += 10;

    doc.text(`Profit Percentage : ${profitPercentage}%`, 20, y);

    // ===== Yearly Growth =====

    y += 20;

    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text("Yearly Growth", 20, y);

    y += 12;

    doc.setFontSize(11);

    doc.text("Year", 20, y);
    doc.text("Value", 80, y);
    doc.text("Profit", 150, y);

    y += 5;

    doc.line(20, y, 190, y);

    y += 8;

    doc.setFont("helvetica", "normal");

    data.chartData.forEach((item, index) => {
      const invested =
        data.principal +
        data.sip * ((index + 1) * 12);

      const profit = item.amount - invested;

      if (y > 270) {
        doc.addPage();
        y = 20;
      }

      doc.text(`${index + 1}`, 20, y);
      doc.text(formatCurrency(item.amount), 80, y);
      doc.text(formatCurrency(profit), 150, y);

      y += 8;
    });

    // ===== Footer =====

    y += 12;

    if (y > 270) {
      doc.addPage();
      y = 20;
    }

    doc.line(20, y, 190, y);

    y += 10;

    doc.setFontSize(10);
    doc.setTextColor(120);

    doc.text(`Generated on ${today}`, 20, y);

    doc.text("RuleWise Financial Literacy Platform", 20, y + 8);

    doc.save("RuleWise-Investment-Report.pdf");

    toast.success("PDF downloaded successfully!");
  };

  return (
    <button
      onClick={generatePDF}
      className="bg-red-500 hover:bg-red-600 transition px-6 py-3 rounded-xl text-white font-semibold"
    >
      📄 Download PDF Report
    </button>
  );
}

export default DownloadPDF;