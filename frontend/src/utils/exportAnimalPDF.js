import jsPDF from "jspdf";
import "jspdf-autotable";

export function exportAnimalPDF(data) {
  const doc = new jsPDF();
  doc.text("Animal Report", 14, 10);

  doc.autoTable({
    head: [["Animal", "Count"]],
    body: Object.entries(data),
  });

  doc.save("animal-report.pdf");
}
