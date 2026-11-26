/* ========================================
   KC NETWORK STATUS
======================================== */

export function initNetworkStatus() {
    const status = document.getElementById("kc-network-status");

    if (!status) {
        console.warn("[KC NETWORK] Status element not found.");
        return;
    }

    const statusText = status.querySelector(".status-text");

    // LEFT TOP NETWORK STATUS
    const detailStatus = document.getElementById("kc-detail-network-status");

    const detailStatusContainer = detailStatus?.closest(".system-time");

    function updateNetworkStatus() {
        const isOnline = navigator.onLine;

        // CENTER HEADER STATUS
        status.classList.toggle("is-offline", !isOnline);

        statusText.textContent = isOnline ? "KC NETWORK ONLINE" : "KC NETWORK OFFLINE";

        // LEFT TOP NETWORK STATUS
        if (detailStatus) {
            detailStatus.textContent = isOnline ? "CONNECTED" : "DISCONNECTED";
        }

        if (detailStatusContainer) {
            detailStatusContainer.classList.toggle("is-offline", !isOnline);
        }

        console.log(`[KC NETWORK] ${isOnline ? "ONLINE" : "OFFLINE"}`);
    }

    window.addEventListener("online", updateNetworkStatus);
    window.addEventListener("offline", updateNetworkStatus);

    // 최초 접속 상태 확인
    updateNetworkStatus();

    console.log("[KC NETWORK] STATUS MONITOR INITIALIZED.");
}
