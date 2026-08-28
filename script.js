// =========================================================
// PRAKTIKUM PERTEMUAN 7
// DASHBOARD PENJADWALAN HEMODIALISIS
// Semua data bersifat SINTETIS.
// =========================================================


// =========================================================
// 1. DATA MESIN HD
// =========================================================

const machines = [
  {
    id: "HD-01",
    status: "Aktif",
    catatan: "Siap digunakan"
  },
  {
    id: "HD-02",
    status: "Aktif",
    catatan: "Siap digunakan"
  },
  {
    id: "HD-03",
    status: "Maintenance",
    catatan: "Kalibrasi sampai 13.00",
    maintenanceUntil: "13:00"
  },
  {
    id: "HD-04",
    status: "Aktif",
    catatan: "Siap digunakan"
  },
  {
    id: "HD-05",
    status: "Aktif",
    catatan: "Siap digunakan"
  },
  {
    id: "HD-06",
    status: "Aktif",
    catatan: "Siap digunakan"
  },
  {
    id: "HD-07",
    status: "Aktif",
    catatan: "Siap digunakan"
  },
  {
    id: "HD-08",
    status: "Aktif",
    catatan: "Siap digunakan"
  }
];


// =========================================================
// 2. DATA JADWAL PASIEN
// =========================================================

const schedules = [

  // =========================
  // SESI PAGI
  // =========================

  {
    patient: "Axel",
    session: "Pagi",
    machine: "HD-01",
    start: "07:00",
    end: "11:00",
    status: "Selesai",
    note: "-"
  },

  {
    patient: "Alexander",
    session: "Pagi",
    machine: "HD-02",
    start: "07:00",
    end: "11:00",
    status: "Berlangsung",
    note: "Monitoring rutin"
  },

  {
    patient: "Elizabeth",
    session: "Pagi",
    machine: "HD-04",
    start: "07:00",
    end: "11:00",
    status: "Terlambat",
    note: "Datang 25 menit terlambat"
  },

  {
    patient: "Dominic",
    session: "Pagi",
    machine: "HD-05",
    start: "07:00",
    end: "11:00",
    status: "Selesai",
    note: "-"
  },

  {
    patient: "Kenneth",
    session: "Pagi",
    machine: "HD-06",
    start: "07:00",
    end: "11:00",
    status: "Menunggu",
    note: "Menunggu asesmen pra-HD"
  },

  {
    patient: "Sterling",
    session: "Pagi",
    machine: "HD-03",
    start: "07:00",
    end: "11:00",
    status: "Batal",
    note: "Mesin maintenance"
  },

  {
    patient: "Bianca",
    session: "Pagi",
    machine: "HD-01",
    start: "07:00",
    end: "11:00",
    status: "Terjadwal",
    note: "Perlu penyesuaian jadwal mesin"
  },

  {
    patient: "James",
    session: "Pagi",
    machine: "HD-02",
    start: "07:00",
    end: "11:00",
    status: "Terjadwal",
    note: "Perlu penyesuaian jadwal mesin"
  },

  {
    patient: "Thomas",
    session: "Pagi",
    machine: "HD-07",
    start: "07:00",
    end: "11:00",
    status: "Terjadwal",
    note: "-"
  },

  {
    patient: "Bryan",
    session: "Pagi",
    machine: "HD-08",
    start: "07:00",
    end: "11:00",
    status: "Menunggu",
    note: "Menunggu konfirmasi kesiapan pasien"
  },


  // =========================
  // SESI SIANG
  // =========================

  {
    patient: "Hans",
    session: "Siang",
    machine: "HD-01",
    start: "12:00",
    end: "16:00",
    status: "Terjadwal",
    note: "-"
  },

  {
    patient: "Hoobs",
    session: "Siang",
    machine: "HD-02",
    start: "12:00",
    end: "16:00",
    status: "Terjadwal",
    note: "-"
  },

  {
    patient: "Swift",
    session: "Siang",
    machine: "HD-03",
    start: "13:00",
    end: "17:00",
    status: "Terjadwal",
    note: "Setelah maintenance selesai"
  },

  {
    patient: "Justin",
    session: "Siang",
    machine: "HD-04",
    start: "12:00",
    end: "16:00",
    status: "Berlangsung",
    note: "Monitoring rutin"
  },

  {
    patient: "Alex",
    session: "Siang",
    machine: "HD-05",
    start: "12:00",
    end: "16:00",
    status: "Terjadwal",
    note: "-"
  },

  {
    patient: "Olivia",
    session: "Siang",
    machine: "HD-06",
    start: "12:00",
    end: "16:00",
    status: "Terlambat",
    note: "Belum hadir sesuai jadwal"
  },

  {
    patient: "Leonor",
    session: "Siang",
    machine: "HD-07",
    start: "12:00",
    end: "16:00",
    status: "Menunggu",
    note: "Menunggu asesmen pra-HD"
  },

  {
    patient: "Jimmy",
    session: "Siang",
    machine: "HD-08",
    start: "12:00",
    end: "16:00",
    status: "Terjadwal",
    note: "-"
  },

  {
    patient: "Robert",
    session: "Siang",
    machine: "HD-01",
    start: "12:00",
    end: "16:00",
    status: "Batal",
    note: "Konfirmasi pembatalan pasien"
  },

  {
    patient: "Oliver",
    session: "Siang",
    machine: "HD-05",
    start: "12:00",
    end: "16:00",
    status: "Terjadwal",
    note: "-"
  }
];


// =========================================================
// 3. KONFIGURASI
// =========================================================

// Karena tersedia 8 mesin HD,
// kapasitas maksimal setiap sesi = 8 pasien.

const SESSION_CAPACITY = 8;


// =========================================================
// 4. AMBIL ELEMEN HTML
// =========================================================

const scheduleBody = document.getElementById("scheduleBody");
const filterSession = document.getElementById("filterSession");
const filterStatus = document.getElementById("filterStatus");
const filterMachine = document.getElementById("filterMachine");
const searchPatient = document.getElementById("searchPatient");

const warningArea = document.getElementById("warningArea");
const machineGrid = document.getElementById("machineGrid");

const resetBtn = document.getElementById("resetBtn");


// =========================================================
// 5. CEK ELEMEN HTML
// =========================================================

// Bagian ini membantu mendeteksi apabila ada ID HTML
// yang tidak ditemukan.

if (
  !scheduleBody ||
  !filterSession ||
  !filterStatus ||
  !filterMachine ||
  !searchPatient ||
  !warningArea ||
  !machineGrid ||
  !resetBtn
) {
  console.error(
    "ERROR: Ada elemen HTML yang tidak ditemukan. Periksa ID pada index.html."
  );
}


// =========================================================
// 6. TANGGAL OTOMATIS
// =========================================================

const currentDate = document.getElementById("currentDate");

if (currentDate) {
  currentDate.textContent =
    new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric"
    }).format(new Date());
}


// =========================================================
// 7. DROPDOWN MESIN
// =========================================================

if (filterMachine) {

  machines.forEach(machine => {

    const option = document.createElement("option");

    option.value = machine.id;
    option.textContent = machine.id;

    filterMachine.appendChild(option);

  });

}


// =========================================================
// 8. BADGE STATUS
// =========================================================

function badgeClass(status) {

  return "badge-" + status.toLowerCase().replace(/\s+/g, "-");

}


// =========================================================
// 9. RENDER TABEL JADWAL
// =========================================================

function renderSchedule() {
  if (!scheduleBody) return;
  const sessionValue = filterSession.value;
  const statusValue = filterStatus.value;
  const machineValue = filterMachine.value;
  const keyword = searchPatient.value.trim().toLowerCase();
  const filtered = schedules.filter(item => {
    const sessionMatch =
      sessionValue === "Semua" ||
      item.session === sessionValue;
    const statusMatch =
      statusValue === "Semua" ||
      item.status === statusValue;
    const machineMatch =
      machineValue === "Semua" ||
      item.machine === machineValue;
    const patientMatch =
  item.patient.toLowerCase().includes(keyword);
    return (
      sessionMatch &&
      statusMatch &&
      machineMatch &&
      patientMatch
    );
  });

  const visibleCount =
    document.getElementById("visibleCount");
  if (visibleCount) {
    visibleCount.textContent = filtered.length;
  }
  if (filtered.length === 0) {
    scheduleBody.innerHTML = `
      <tr>
        <td colspan="8" class="empty-row">
          Tidak ada data yang sesuai filter.
        </td>
      </tr>
    `;
    return;
  }

  scheduleBody.innerHTML =
    filtered.map((item, index) => {
      return `
        <tr>
          <td>${index + 1}</td>
          <td>
            <strong>${item.patient}</strong>
          </td>
          <td>${item.session}</td>
          <td>${item.machine}</td>
          <td>${item.start}</td>
          <td>${item.end}</td>
          <td>
            <span class="badge ${badgeClass(item.status)}">
              ${item.status}
            </span>
          </td>
          <td>${item.note}</td>
        </tr>
      `;
    }).join("");
}


// =========================================================
// 10. RINGKASAN STATUS
// =========================================================

function renderSummary() {

  const count = status => {

    return schedules.filter(
      item => item.status === status
    ).length;

  };


  const total = document.getElementById("countTotal");
  const selesai = document.getElementById("countSelesai");
  const berlangsung = document.getElementById("countBerlangsung");
  const menunggu = document.getElementById("countMenunggu");
  const terlambat = document.getElementById("countTerlambat");
  const batal = document.getElementById("countBatal");

    // Ringkasan jumlah mesin HD
  const activeMachines = machines.filter(
    machine => machine.status === "Aktif"
  ).length;

  const maintenanceMachines = machines.filter(
    machine => machine.status === "Maintenance"
  ).length;

  document.getElementById("countMachines").textContent = machines.length;

  document.getElementById("machineStatusText").textContent =
    `${activeMachines} Aktif • ${maintenanceMachines} Maintenance`;

  if (total) {
    total.textContent = schedules.length;
  }

  if (selesai) {
    selesai.textContent = count("Selesai");
  }

  if (berlangsung) {
    berlangsung.textContent = count("Berlangsung");
  }

  if (menunggu) {
    menunggu.textContent = count("Menunggu");
  }

  if (terlambat) {
    terlambat.textContent = count("Terlambat");
  }

  if (batal) {
    batal.textContent = count("Batal");
  }

}


// =========================================================
// 11. STATUS MESIN
// =========================================================

function renderMachines() {

  if (!machineGrid) return;


  machineGrid.innerHTML =
    machines.map(machine => {

      const className =
        machine.status === "Maintenance"
          ? "maintenance"
          : "available";


      return `
        <div class="machine-card ${className}">

          <strong>${machine.id}</strong>

          <div>${machine.status}</div>

          <small>${machine.catatan}</small>

        </div>
      `;

    }).join("");

}


// =========================================================
// 12. DETEKSI KONFLIK JADWAL
// =========================================================

function findConflicts() {

  const conflicts = [];


  for (let i = 0; i < schedules.length; i++) {

    for (let j = i + 1; j < schedules.length; j++) {

      const a = schedules[i];
      const b = schedules[j];


      const sameMachine =
        a.machine === b.machine;

      const sameSession =
        a.session === b.session;

      const sameTime =
        a.start === b.start &&
        a.end === b.end;

      const bothActive =
        a.status !== "Batal" &&
        b.status !== "Batal";


      if (
        sameMachine &&
        sameSession &&
        sameTime &&
        bothActive
      ) {

        conflicts.push(
          `${a.machine}: ${a.patient} dan ${b.patient} ` +
          `pada sesi ${a.session}`
        );

      }

    }

  }


  return conflicts;

}


// =========================================================
// 13. FITUR BARU
// DETEKSI JADWAL PADA MESIN MAINTENANCE
// =========================================================

function findMaintenanceConflicts() {

  const conflicts = [];


  schedules.forEach(schedule => {

    const machine =
      machines.find(
        item => item.id === schedule.machine
      );


    // Mesin tidak ditemukan
    if (!machine) {
      return;
    }


    // Mesin bukan maintenance
    if (machine.status !== "Maintenance") {
      return;
    }


    // Jadwal batal tidak dihitung
    if (schedule.status === "Batal") {
      return;
    }


    // Jika maintenance tidak memiliki batas waktu
    if (!machine.maintenanceUntil) {

      conflicts.push(
        `${schedule.machine}: ${schedule.patient} ` +
        `terjadwal pada mesin maintenance.`
      );

      return;
    }


    // Bandingkan waktu mulai jadwal dengan
    // waktu maintenance selesai.

    if (schedule.start < machine.maintenanceUntil) {

      conflicts.push(
        `${schedule.machine}: ${schedule.patient} ` +
        `dijadwalkan ${schedule.start}–${schedule.end}, ` +
        `sedangkan maintenance selesai pukul ` +
        `${machine.maintenanceUntil}.`
      );

    }

  });


  return conflicts;

}


// =========================================================
// 14. PERINGATAN OTOMATIS
// =========================================================

function renderWarnings() {

  if (!warningArea) return;


  const warnings = [];


  // -------------------------------------------------------
  // A. MESIN MAINTENANCE
  // -------------------------------------------------------

  const maintenanceMachines =
    machines.filter(
      machine => machine.status === "Maintenance"
    );


  if (maintenanceMachines.length > 0) {

    warnings.push({

      type: "danger",

      title: "Mesin Maintenance",

      text:
        `${maintenanceMachines.map(m => m.id).join(", ")} ` +
        `sedang dalam maintenance. Periksa jadwal ` +
        `yang menggunakan mesin tersebut.`

    });

  }


  // -------------------------------------------------------
  // B. JADWAL MENGGUNAKAN MESIN MAINTENANCE
  // -------------------------------------------------------

  const maintenanceConflicts =
    findMaintenanceConflicts();


  if (maintenanceConflicts.length > 0) {

    warnings.push({

      type: "danger",

      title: "Jadwal Mesin Tidak Tersedia",

      text: maintenanceConflicts.join(" • ")

    });

  }


  // -------------------------------------------------------
  // C. KONFLIK MESIN
  // -------------------------------------------------------

  const conflicts =
    findConflicts();


  if (conflicts.length > 0) {

    warnings.push({

      type: "danger",

      title: "Jadwal Bentrok",

      text: conflicts.join(" • ")

    });

  }


  // -------------------------------------------------------
  // D. KAPASITAS SESI
  // -------------------------------------------------------

  ["Pagi", "Siang"].forEach(session => {

    const totalSession =
      schedules.filter(item =>

        item.session === session &&
        item.status !== "Batal"

      ).length;


    if (totalSession >= SESSION_CAPACITY) {

      warnings.push({

        type: "warning",

        title: `Kapasitas Sesi ${session}`,

        text:
          `${totalSession}/${SESSION_CAPACITY} slot terisi. ` +
          `Kapasitas maksimal adalah ` +
          `${SESSION_CAPACITY} pasien per sesi.`

      });

    }

  });


  // -------------------------------------------------------
  // E. PASIEN TERLAMBAT
  // -------------------------------------------------------

  const late =
    schedules.filter(
      item => item.status === "Terlambat"
    );


  if (late.length > 0) {

    warnings.push({

      type: "warning",

      title: "Pasien Terlambat",

      text:
        `${late.length} pasien berstatus terlambat: ` +
        `${late.map(item => item.patient).join(", ")}.`

    });

  }


  // -------------------------------------------------------
  // F. JIKA TIDAK ADA PERINGATAN
  // -------------------------------------------------------

  if (warnings.length === 0) {

    warnings.push({

      type: "success",

      title: "Tidak Ada Peringatan",

      text:
        "Tidak ditemukan konflik jadwal, " +
        "mesin maintenance, kapasitas penuh, " +
        "atau pasien terlambat."

    });

  }


  warningArea.innerHTML =
    warnings.map(item => {

      return `
        <div class="warning-card ${item.type}">

          <strong>${item.title}</strong>

          <span>${item.text}</span>

        </div>
      `;

    }).join("");

}


// =========================================================
// 15. INDIKATOR PEMANFAATAN SESI
// =========================================================

function renderSessionIndicators() {

  ["Pagi", "Siang"].forEach(session => {

    const total =
      schedules.filter(item =>

        item.session === session &&
        item.status !== "Batal"

      ).length;


    const percentage =
      Math.min(
        (total / SESSION_CAPACITY) * 100,
        100
      );


    const key =
      session.toLowerCase();


    const textElement =
      document.getElementById(`${key}Text`);

    const barElement =
      document.getElementById(`${key}Bar`);


    if (textElement) {

      textElement.textContent =
        `${total} pasien / kapasitas ${SESSION_CAPACITY}`;

    }


    if (barElement) {

      barElement.style.width =
        `${percentage}%`;

    }

  });

}


// =========================================================
// 16. FILTER
// =========================================================

if (filterSession) {

  filterSession.addEventListener(
    "change",
    renderSchedule
  );

}


if (filterStatus) {

  filterStatus.addEventListener(
    "change",
    renderSchedule
  );

}


if (filterMachine) {

  filterMachine.addEventListener(
    "change",
    renderSchedule
  );

}


if (searchPatient) {

  searchPatient.addEventListener(
    "input",
    renderSchedule
  );

}


// =========================================================
// 17. RESET FILTER
// =========================================================

if (resetBtn) {

  resetBtn.addEventListener("click", () => {

    filterSession.value = "Semua";

    filterStatus.value = "Semua";

    filterMachine.value = "Semua";

    searchPatient.value = "";

    renderSchedule();

  });

}


// =========================================================
// 18. JALANKAN DASHBOARD
// =========================================================

renderSummary();

renderSchedule();

renderMachines();

renderWarnings();

renderSessionIndicators();


// =========================================================
// SELESAI
// =========================================================

console.log(
  "Dashboard Hemodialisis berhasil dijalankan.",
  `${schedules.length} data pasien`,
  `${machines.length} mesin HD`
);