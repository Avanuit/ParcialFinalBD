const renderTable = (rows, containerId) => {
  const container = document.getElementById(containerId);
  if (!rows || rows.length === 0) {
    container.innerHTML = '<div class="db-status">No rows found.</div>';
    return;
  }
  const headers = Object.keys(rows[0]);
  const headerHtml = headers.map((header) => `<th>${header}</th>`).join('');
  const rowsHtml = rows.map((row) => {
    const cells = headers.map((header) => {
      const value = row[header];
      if (value === null || value === undefined) {
        return '<td><span class="null-val">NULL</span></td>';
      }
      return `<td>${value}</td>`;
    }).join('');
    return `<tr>${cells}</tr>`;
  }).join('');
  container.innerHTML = `<table><thead><tr>${headerHtml}</tr></thead><tbody>${rowsHtml}</tbody></table>`;
};

const loadMysqlTable = async (tableName) => {
  const containerId = `result-${tableName}`;
  const container = document.getElementById(containerId);
  container.innerHTML = '<div class="db-status">Loading...</div>';
  try {
    const response = await fetch(`/api/mysql/${tableName}`);
    if (!response.ok) {
      const err = await response.json();
      container.innerHTML = `<div class="db-status" style="color:var(--red)">Error: ${err.error}</div>`;
      return;
    }
    const rows = await response.json();
    renderTable(rows, containerId);
  } catch (error) {
    container.innerHTML = `<div class="db-status" style="color:var(--red)">Connection error: ${error.message}</div>`;
  }
};

const buildFirestoreCard = (record) => {
  const tipo = record.tipo || 'unknown';
  const tipoClass = `tipo-${tipo}`;
  const recordId = record.id || record.firestoreId;

  const excludedKeys = ['tipo', 'id', 'firestoreId'];
  const fields = Object.entries(record)
    .filter(([key]) => !excludedKeys.includes(key))
    .map(([key, value]) => {
      let displayValue = value;
      if (Array.isArray(value)) displayValue = `[${value.join(', ')}]`;
      else if (value === null) displayValue = 'null';
      return `<div class="firestore-field"><span class="firestore-field-key">${key}:</span><span>${displayValue}</span></div>`;
    }).join('');

  return `
    <div class="firestore-doc">
      <div class="firestore-doc-id">Firestore ID: ${record.firestoreId}</div>
      <span class="firestore-doc-tipo ${tipoClass}">${tipo}</span>
      <div class="firestore-doc-id-campo">${recordId}</div>
      <div class="firestore-doc-fields">${fields}</div>
    </div>`;
};

const loadFirestoreData = async () => {
  const grid = document.getElementById('firestoreGrid');
  const countEl = document.getElementById('firestoreCount');
  grid.innerHTML = '<div class="db-status">Loading from Firestore...</div>';
  countEl.textContent = '';

  try {
    const response = await fetch('/api/firestore/rawdata');
    if (!response.ok) {
      const err = await response.json();
      grid.innerHTML = `<div class="db-status" style="color:var(--red)">Error: ${err.error}</div>`;
      return;
    }
    const data = await response.json();

    if (data.records.length === 0) {
      grid.innerHTML = '<div class="db-status">No documents found in rawData collection.</div>';
      return;
    }

    countEl.textContent = `${data.count} documents loaded`;
    grid.innerHTML = data.records.map(buildFirestoreCard).join('');
  } catch (error) {
    grid.innerHTML = `<div class="db-status" style="color:var(--red)">Connection error: ${error.message}</div>`;
  }
};

document.getElementById('loadFirestoreBtn').addEventListener('click', loadFirestoreData);

document.querySelectorAll('.db-load-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const tableName = button.getAttribute('data-table');
    loadMysqlTable(tableName);
  });
});

const createZoomModal = () => {
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = '0';
  overlay.style.left = '0';
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.backgroundColor = 'rgba(0, 0, 0, 0.9)';
  overlay.style.zIndex = '10000';
  overlay.style.display = 'none';
  overlay.style.justifyContent = 'center';
  overlay.style.alignItems = 'center';
  overlay.style.cursor = 'zoom-out';

  const zoomedImg = document.createElement('img');
  zoomedImg.style.maxWidth = '90%';
  zoomedImg.style.maxHeight = '90%';
  zoomedImg.style.objectFit = 'contain';
  zoomedImg.style.borderRadius = '4px';
  zoomedImg.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';

  overlay.appendChild(zoomedImg);
  document.body.appendChild(overlay);

  document.getElementById('diagrams')?.addEventListener('click', (e) => {
    if (e.target.tagName === 'IMG') {
      zoomedImg.src = e.target.src;
      overlay.style.display = 'flex';
    }
  });

  overlay.addEventListener('click', () => {
    overlay.style.display = 'none';
  });
};

createZoomModal();