javascript:(async function () {
  // --- 1. OPERATOR INPUT & VALIDATION ---
  const lineInput = prompt("Which line number would you like to print from? (e.g., L02, L06, L11)", "L02");
  if (!lineInput) return;

  const targetLine = lineInput.toUpperCase().trim();
  const countInput = prompt(`How many pallets of line ${targetLine} do you want to print?`, "1");
  const totalPallets = parseInt(countInput, 10);

  if (isNaN(totalPallets) || totalPallets <= 0) {
    return alert("Please enter a valid number greater than 0.");
  }

  console.log(`Starting slow-hardware optimized print loop for ${totalPallets} pallets on line ${targetLine}.`);

  const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // --- 2. NATIVE DIALOG INTERCEPTION ---
  // Temporarily override blocking alerts/confirms during batch execution
  const originalAlert = window.alert;
  const originalConfirm = window.confirm;

  window.alert = function (msg) {
    console.log("Intercepted browser alert:", msg);
    return true;
  };
  window.confirm = function () {
    return true;
  };

  // --- 3. BATCH EXECUTION LOOP ---
  for (let i = 1; i <= totalPallets; i++) {
    console.log(`Processing pallet ${i} of ${totalPallets}...`);

    // Step A: Locate and select the target production line
    let lineElement = null;
    for (let attempt = 0; attempt < 20; attempt++) {
      lineElement = Array.from(document.querySelectorAll("td, div, span, p")).find(
        (el) => el.textContent && el.textContent.trim().toUpperCase() === targetLine && el.offsetWidth > 0
      );
      if (lineElement) break;
      await sleep(500);
    }

    if (!lineElement) {
      window.alert = originalAlert;
      window.confirm = originalConfirm;
      window.alert(`Automation stopped: Could not find line box for '${lineInput}' after waiting.`);
      return;
    }

    lineElement.click();
    await sleep(1000);

    // Step B: Trigger "Pallet FULL" action
    let palletFullBtn = null;
    for (let attempt = 0; attempt < 20; attempt++) {
      palletFullBtn = Array.from(document.querySelectorAll("button, input[type='button'], div, span, a")).find(
        (el) => el.textContent && el.textContent.trim() === "Pallet FULL" && el.offsetWidth > 0
      );
      if (palletFullBtn) break;
      await sleep(500);
    }

    if (!palletFullBtn) {
      window.alert = originalAlert;
      window.confirm = originalConfirm;
      window.alert(`Automation stopped: 'Pallet FULL' button missing or lagged at loop ${i}.`);
      return;
    }

    palletFullBtn.click();
    await sleep(1500);

    // Step C: Confirm print modal ("OK")
    let okBtn = null;
    for (let attempt = 0; attempt < 20; attempt++) {
      okBtn = Array.from(document.querySelectorAll("button, input[type='button'], div, span, a")).find((el) => {
        if (!el.textContent) return false;
        const label = el.textContent.trim();
        return (label === "Ok" || label === "OK") && el.offsetWidth > 0 && el.offsetHeight > 0;
      });
      if (okBtn) break;
      await sleep(500);
    }

    if (okBtn) {
      okBtn.click();
      await sleep(2500);
    } else {
      console.log("Native alert handled confirmation or HTML button lagged.");
    }

    await sleep(2000);

    // Step D: Slow-hardware spinner detection ("Executing")
    // Require 3 consecutive clean checks before advancing to prevent race conditions
    let clearChecks = 0;
    while (true) {
      const activeLoaders = Array.from(
        document.querySelectorAll("div, span, h5, h6, p, td, [class*='loading'], [id*='loading']")
      ).filter((el) => el.textContent && el.textContent.includes("Executing"));

      if (activeLoaders.length === 0) {
        clearChecks++;
        if (clearChecks >= 3) break;
      } else {
        clearChecks = 0;
        console.log("Slower hardware lag detected: Spinner still processing...");
      }
      await sleep(1000);
    }

    console.log(`Pallet ${i} successfully cleared.`);
    await sleep(4500);
  }

  // --- 4. RESTORE NATIVE DIALOGS & NOTIFY COMPLETION ---
  window.alert = originalAlert;
  window.confirm = originalConfirm;
  alert(`Successfully processed all ${totalPallets} pallets for line ${targetLine}!`);
})();
