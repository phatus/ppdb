import { jsPDF } from "jspdf";

const loadImage = (url: string): Promise<HTMLImageElement> => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "Anonymous"; // Try to handle CORS if needed
        img.src = url;
        img.onload = () => resolve(img);
        img.onerror = (e) => reject(e);
    });
};

export const generateExamCardPDF = async (student: any, settings?: any) => {
    const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a5" // Standard card size ID card is too small, A5 is good for exam card
    });

    // Default Settings if not provided
    const schoolName = settings?.schoolName || "SEKOLAH DEMO";
    const schoolAddress = settings?.contact?.address || "Alamat Sekolah Belum Diatur";
    const logoUrl = settings?.logoUrl || null;

    // === Background & Border ===
    doc.setDrawColor(0, 0, 0);
    doc.setLineWidth(0.5);
    doc.rect(5, 5, 200, 138); // Border

    // === Header ===
    // Logo
    if (logoUrl) {
        try {
            const logoImg = await loadImage(logoUrl);
            doc.addImage(logoImg, 'PNG', 12, 10, 20, 20); // Adjust size/pos as needed
        } catch (e) {
            console.error("Failed to load school logo", e);
            // Fallback Circle
            doc.setFillColor(200, 200, 200);
            doc.circle(22, 20, 10, 'F');
        }
    } else {
        // Fallback Circle
        doc.setFillColor(200, 200, 200);
        doc.circle(22, 20, 10, 'F');
        doc.setFontSize(8);
        doc.text("LOGO", 18, 21);
    }

    // School Info
    doc.setFont("helvetica", "bold");
    doc.setFontSize(16);
    doc.text(schoolName.toUpperCase(), 40, 18);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`KARTU PESERTA UJIAN SELEKSI PPDB ${settings?.academicYear || ""}`, 40, 24);
    doc.text(schoolAddress, 40, 29);

    doc.line(5, 34, 205, 34); // Header separator

    // === Photo Placeholder or Actual Photo ===
    const photoUrl = student.photoProfile || (student.documents && student.documents.pasFoto);

    if (photoUrl) {
        try {
            const img = await loadImage(photoUrl);
            // doc.addImage supports HTMLImageElement directly
            doc.addImage(img, 'JPEG', 15, 45, 30, 40);
        } catch (e) {
            console.error("Error loading image for PDF", e);
            // Fallback to placeholder
            doc.rect(15, 45, 30, 40);
            doc.setFontSize(8);
            doc.setTextColor(150);
            doc.text("FOTO", 22, 65);
            doc.text("3 x 4", 23, 70);
            doc.setTextColor(0);
        }
    } else {
        doc.rect(15, 45, 30, 40); // 3x4 photo ratio
        doc.setFontSize(8);
        doc.setTextColor(150);
        doc.text("FOTO", 22, 65);
        doc.text("3 x 4", 23, 70);
        doc.setTextColor(0);
    }

    // === Student Details ===
    doc.setFontSize(12);
    doc.setFont("helvetica", "bold");
    doc.text("DATA PESERTA", 55, 45);

    doc.setFont("helvetica", "normal");
    const startY = 55;
    const lineHeight = 8;

    const details = [
        { label: "Nomor Pendaftaran", value: student.id.substring(0, 8).toUpperCase() },
        { label: "NISN", value: student.nisn },
        { label: "Nama Lengkap", value: student.fullName },
        { label: "Jalur Pendaftaran", value: (student.category || 'Reguler').toUpperCase() },
        { label: "Asal Sekolah", value: student.schoolOrigin || "-" }
    ];

    details.forEach((item, index) => {
        doc.text(item.label, 55, startY + (index * lineHeight));
        doc.text(":", 95, startY + (index * lineHeight));
        doc.setFont("helvetica", "bold");
        doc.text(item.value, 100, startY + (index * lineHeight));
        doc.setFont("helvetica", "normal");
    });

    // === CBT Account Info Box ===
    doc.setDrawColor(0, 0, 0);
    doc.setFillColor(245, 245, 245);
    doc.roundedRect(145, 45, 55, 40, 2, 2, 'FD');

    doc.setFont("helvetica", "bold");
    doc.setFontSize(10);
    doc.text("AKUN CBT", 160, 52);

    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text("Username :", 150, 62);
    doc.text("Password :", 150, 72);

    doc.setFont("courier", "bold");
    doc.setFontSize(12);
    doc.text(student.cbtAccount || "-", 170, 62);
    doc.text(student.cbtPassword || "-", 170, 72);

    // === Rules / Footer ===
    doc.setFont("helvetica", "italic");
    doc.setFontSize(9);
    doc.text("* Kartu ini wajib dibawa saat pelaksanaan ujian seleksi.", 15, 100);
    doc.text("* Peserta diharapkan hadir 30 menit sebelum ujian dimulai.", 15, 105);
    doc.text("* Gunakan akun CBT di atas untuk login ke sistem ujian.", 15, 110);

    // === Signature ===
    const date = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
    doc.setFont("helvetica", "normal");
    doc.text(`Surakarta, ${date}`, 150, 110);
    doc.text("Panitia PPDB", 150, 115);
    // Placeholder Signature
    doc.line(150, 130, 190, 130);
    doc.text("( ..................................... )", 150, 135);

    // Save
    // Open in new window for print/save
    window.open(doc.output('bloburl'), '_blank');
};
