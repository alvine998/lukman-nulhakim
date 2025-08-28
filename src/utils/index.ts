// utils/downloadPdf.ts
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { cvData } from "@/data/cv";

export function downloadPdf() {
  const doc = new jsPDF();

  // Header
  doc.setFontSize(20);
  doc.text(cvData.name, 20, 20);
  doc.setFontSize(14);
  doc.text(cvData.title, 20, 30);

  // About
  doc.setFontSize(12);
  doc.text("About Me:", 20, 45);
  doc.text(cvData.about, 20, 55, { maxWidth: 170 });

  // Experience
  autoTable(doc, {
    startY: 70,
    head: [["Role", "Company", "Duration"]],
    body: cvData.experience.map((exp) => [exp.role, exp.company, exp.duration]),
  });

  // Skills
  autoTable(doc, {
    startY: (doc as any).lastAutoTable.finalY + 10,
    head: [["Skills"]],
    body: cvData.skills.map((s) => [s]),
  });

  // Contact
  autoTable(doc, {
    startY: (doc as any).lastAutoTable.finalY + 10,
    head: [["Type", "Value"]],
    body: [
      ["Email", cvData.contact.email],
      ["LinkedIn", cvData.contact.linkedin],
      ["GitHub", cvData.contact.github],
    ],
  });

  doc.save(`${cvData.name}-CV.pdf`);
}
