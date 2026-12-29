    document.getElementById('btnInvPrint').addEventListener('click', () => {
      const invEl = document.getElementById('printInvoiceArea');
      const printRoot = document.getElementById('printRoot');
      if (invEl && printRoot) {
        printRoot.innerHTML = '';
        const clone = invEl.cloneNode(true);
        clone.removeAttribute('id');
        printRoot.appendChild(clone);
      }
      if (window.AndroidBridge && typeof window.AndroidBridge.printPage === 'function') {
        window.AndroidBridge.printPage();
      } else {
        window.print();
      }
    });