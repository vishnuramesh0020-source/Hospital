export const exportToExcel = (filename, dataArray, headersMap) => {
  if (!dataArray || dataArray.length === 0) return;
  const headers = headersMap ? Object.values(headersMap) : Object.keys(dataArray[0]);
  const keys = headersMap ? Object.keys(headersMap) : Object.keys(dataArray[0]);
  let csvContent = '\uFEFF'; 
  csvContent += headers.map((h) => `"${h}"`).join(',') + '\r\n';
  dataArray.forEach((row) => {
    const rowValues = keys.map((key) => {
      let val = row[key];
      if (val === null || val === undefined) val = '';
      if (typeof val === 'object') val = JSON.stringify(val);
      val = String(val).replace(/"/g, '""'); // Escape double quotes
      return `"${val}"`;
    });
    csvContent += rowValues.join(',') + '\r\n';
  });
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}_${new Date().toISOString().split('T')[0]}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
export default exportToExcel;