import { jsPDF } from "jspdf";

const slug = (text) => text.replace(/[^a-z0-9]+/gi, "_").replace(/^_|_$/g, "");

// Builds a landscape A4 certificate and downloads it as a PDF file.
export function downloadCertificate({ studentName, courseName, trainer, completedAt, courseId }) {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const W = doc.internal.pageSize.getWidth(); // 297
  const H = doc.internal.pageSize.getHeight(); // 210
  const cx = W / 2;

  // Background + borders
  doc.setFillColor(250, 251, 255);
  doc.rect(0, 0, W, H, "F");
  doc.setDrawColor(26, 35, 50);
  doc.setLineWidth(2.2);
  doc.rect(8, 8, W - 16, H - 16);
  doc.setDrawColor(201, 162, 39);
  doc.setLineWidth(0.8);
  doc.rect(13, 13, W - 26, H - 26);

  // Heading
  doc.setTextColor(26, 35, 50);
  doc.setFont("times", "bold");
  doc.setFontSize(38);
  doc.text("CERTIFICATE", cx, 48, { align: "center" });
  doc.setFontSize(16);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(201, 162, 39);
  doc.text("OF COMPLETION", cx, 58, { align: "center", charSpace: 3 });

  // Body
  doc.setTextColor(90, 100, 115);
  doc.setFontSize(13);
  doc.text("This certificate is proudly presented to", cx, 80, { align: "center" });

  doc.setTextColor(26, 35, 50);
  doc.setFont("times", "bolditalic");
  doc.setFontSize(34);
  doc.text(studentName, cx, 98, { align: "center" });
  doc.setDrawColor(201, 162, 39);
  doc.setLineWidth(0.5);
  doc.line(cx - 70, 103, cx + 70, 103);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(90, 100, 115);
  doc.setFontSize(13);
  doc.text("for successfully completing the course", cx, 117, { align: "center" });

  doc.setTextColor(37, 99, 235);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(courseName, cx, 131, { align: "center", maxWidth: W - 60 });

  // Footer
  const date = new Date(completedAt || Date.now()).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  doc.setTextColor(26, 35, 50);
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  doc.text(date, 55, 168, { align: "center" });
  doc.line(30, 171, 80, 171);
  doc.setFontSize(10);
  doc.setTextColor(120, 130, 145);
  doc.text("Date of completion", 55, 177, { align: "center" });

  doc.setTextColor(26, 35, 50);
  doc.setFontSize(12);
  doc.text(trainer || "Smart Student Management", W - 55, 168, { align: "center" });
  doc.line(W - 80, 171, W - 30, 171);
  doc.setFontSize(10);
  doc.setTextColor(120, 130, 145);
  doc.text("Course trainer", W - 55, 177, { align: "center" });

  doc.setFontSize(9);
  doc.text(`Certificate ID: SLMS-${courseId}-${Date.parse(completedAt || new Date())
    .toString(36)
    .toUpperCase()}`, cx, 190, { align: "center" });
  doc.text("Smart Student Management", cx, 195, { align: "center" });

  doc.save(`${slug(courseName)}_Certificate.pdf`);
}
