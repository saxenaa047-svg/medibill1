    document.getElementById('btnExportJson').addEventListener('click', () => {
      exportTextFile('medbill_backup_' + todayISO() + '.json', 'application/json', JSON.stringify(state, null, 2));
    });