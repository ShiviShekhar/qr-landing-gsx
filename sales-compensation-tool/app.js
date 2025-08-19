document.addEventListener('DOMContentLoaded', function () {
    const ctx = document.getElementById('bubbleChart')?.getContext('2d');
    if (ctx) {
        const data = {
            datasets: [{
                label: 'Payments',
                data: [
                    { x: 'Oct 2024', y: 22000, r: 10 },
                    { x: 'Nov 2024', y: 8000, r: 5 },
                    { x: 'Dec 2024', y: 20000, r: 9 },
                    { x: 'Jan 2025', y: 5000, r: 4 },
                    { x: 'Feb 2025', y: 15000, r: 7 },
                    { x: 'Mar 2025', y: 28000, r: 12 },
                    { x: 'Apr 2025', y: 8000, r: 5 },
                    { x: 'May 2025', y: 48000, r: 18 },
                    { x: 'Jun 2025', y: 8000, r: 5 },
                    { x: 'Jul 2025', y: 15000, r: 7 },
                    { x: 'Aug 2025', y: 42000, r: 16 },
                    { x: 'Sep 2025', y: 82000, r: 25 },
                ],
                backgroundColor: 'rgba(0, 188, 235, 0.5)',
                borderColor: 'rgba(0, 188, 235, 1)',
                borderWidth: 1
            }]
        };

        const options = {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    type: 'category',
                    labels: ['Oct 2024', 'Nov 2024', 'Dec 2024', 'Jan 2025', 'Feb 2025', 'Mar 2025', 'Apr 2025', 'May 2025', 'Jun 2025', 'Jul 2025', 'Aug 2025', 'Sep 2025'],
                    grid: {
                        display: false
                    }
                },
                y: {
                    beginAtZero: true,
                    max: 100000,
                    ticks: {
                        callback: function(value, index, values) {
                            if (value === 0) return '0';
                            return (value / 1000) + 'K';
                        }
                    }
                }
            }
        };

        new Chart(ctx, {
            type: 'bubble',
            data: data,
            options: options
        });
    }
});
