// Initialize Charts when DOM loads
document.addEventListener('DOMContentLoaded', () => {
    
    // Set up Chart.js defaults for dark theme
    Chart.defaults.color = '#9CA3AF';
    Chart.defaults.font.family = "'Inter', sans-serif";

    // 1. TPS Line Chart
    const ctxTps = document.getElementById('tpsChart').getContext('2d');
    
    // Create gradient for the line chart
    const gradientTps = ctxTps.createLinearGradient(0, 0, 0, 400);
    gradientTps.addColorStop(0, 'rgba(20, 241, 149, 0.5)'); // Solana Green
    gradientTps.addColorStop(1, 'rgba(20, 241, 149, 0.0)');

    const tpsChart = new Chart(ctxTps, {
        type: 'line',
        data: {
            labels: ['10:00', '10:05', '10:10', '10:15', '10:20', '10:25', '10:30'],
            datasets: [{
                label: 'Transactions Per Second',
                data: [2500, 2750, 2600, 3100, 2800, 2900, 2845],
                borderColor: '#14F195',
                backgroundColor: gradientTps,
                borderWidth: 2,
                fill: true,
                tension: 0.4,
                pointRadius: 0,
                pointHitRadius: 10,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(17, 17, 17, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#14F195',
                    borderColor: '#374151',
                    borderWidth: 1
                }
            },
            scales: {
                x: {
                    grid: { display: false, drawBorder: false }
                },
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)', drawBorder: false },
                    min: 2000
                }
            }
        }
    });

    // 2. DEX Volume Doughnut Chart
    const ctxDex = document.getElementById('dexChart').getContext('2d');
    const dexChart = new Chart(ctxDex, {
        type: 'doughnut',
        data: {
            labels: ['Jupiter', 'Raydium', 'Orca', 'Meteora'],
            datasets: [{
                data: [55, 25, 15, 5],
                backgroundColor: [
                    '#9945FF', // Purple
                    '#14F195', // Green
                    '#3B82F6', // Blue
                    '#F59E0B'  // Yellow
                ],
                borderWidth: 0,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'right',
                    labels: { color: '#D1D5DB', padding: 20, usePointStyle: true }
                }
            }
        }
    });

    // Simulate Live Data Updates
    setInterval(() => {
        // Update TPS number randomly
        const baseTps = 2800;
        const variance = Math.floor(Math.random() * 400) - 200;
        const newTps = baseTps + variance;
        document.getElementById('tps-value').innerText = newTps.toLocaleString();

        // Update Chart Data
        const data = tpsChart.data.datasets[0].data;
        data.shift(); // Remove oldest
        data.push(newTps); // Add new
        tpsChart.update('none'); // Update without full animation for performance
    }, 3000);
});
