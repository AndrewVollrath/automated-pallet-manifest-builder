# Automated Pallet Manifest & Print Batcher

An asynchronous browser automation script engineered to batch-process `"Pallet FULL"` print and label generation workflows on legacy or slow-responding shop-floor terminals.

## Operational Problem Solved
Printing multiple pallet labels sequentially on warehouse terminals requires repetitive clicking through confirmation prompts and waiting on slow server spinners (`"Executing"`). This script automates multi-pallet print batches while dynamically adapting to hardware and network lag.

## Key Features
* **Batch Line Execution:** Prompts the operator for a target production line (e.g., `L02`, `L06`, `L11`) and batch count, then loops through the entire print sequence hands-free.
* **Slow-Hardware Spinner Detection:** Actively monitors DOM loading indicators (`"Executing"`) and waits for consecutive clean checks before advancing to the next pallet, preventing race conditions on older terminals.
* **Native Dialog Interception & Safe Restore:** Temporarily overrides `window.alert` and `window.confirm` during batch execution to prevent blocking popups, automatically restoring native browser dialogs upon completion or error.

## Technologies Used
* JavaScript (ES6+ Async/Await), DOM Element Polling, Browser Dialog Interception
