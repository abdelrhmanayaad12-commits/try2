/* SIDEBAR MENU */

const menuBtn = document.getElementById("menuBtn");

if (menuBtn) {

    menuBtn.addEventListener("click", function () {

        document.body.classList.toggle("sidebar-collapsed");

    });

}


/* STATISTICS BUTTON */

const checkBtn = document.getElementById("checkBtn");
const statsMessage = document.getElementById("statsMessage");

if (checkBtn && statsMessage) {

    checkBtn.addEventListener("click", function () {

        statsMessage.textContent =
            "Statistics updated successfully!";

    });

}


/* PROGRESS CIRCLE */

const progressCircle = document.querySelector(".progress-circle");
const percentageText = document.getElementById("percentage");

const circleColors = [
    "#193B5B",
    "#F59E0B",
    "#64748B"
];

function updateProgress() {

    if (!progressCircle) return;

    progressCircle.style.background = `
        conic-gradient(
            ${circleColors[0]} 0% 33.33%,
            ${circleColors[1]} 33.33% 66.66%,
            ${circleColors[2]} 66.66% 100%
        )
    `;

    if (percentageText) {

        percentageText.textContent = "45%";

    }

}

updateProgress();


/* BAR CHART */

const canvas = document.getElementById("resultChart");

if (canvas) {

    const ctx = canvas.getContext("2d");


    /* MONTHS */

    const months = [
        "JAN",
        "FEB",
        "MAR",
        "APR",
        "MAY",
        "JUN",
        "JUL",
        "AUG",
        "SEP"
    ];


    /* DATA 2024 */

    const data2024 = [
        20, 27, 19, 25, 37, 26, 37, 27, 33
    ];


    /* DATA 2025 */

    const data2025 = [
        38, 44, 33, 16, 30, 47, 20, 24, 20
    ];


    /* DATA 2026 */

    const data2026 = [
        30, 35, 25, 40, 32, 38, 28, 35, 42
    ];


    /* CHART COLORS */

    const colors = {
        year2024: "#F59E0B",
        year2025: "#193B5B",
        year2026: "#64748B"
    };


    /* DRAW CHART */

    function drawChart() {

        const rect = canvas.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        if (width === 0 || height === 0) return;

        const dpr = window.devicePixelRatio || 1;

        canvas.width = width * dpr;
        canvas.height = height * dpr;

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        ctx.clearRect(0, 0, width, height);


        /* CHART DIMENSIONS */

        const left = 35;
        const right = 15;
        const top = 20;
        const bottom = 35;

        const chartWidth = width - left - right;
        const chartHeight = height - top - bottom;


        /* GRID LINES */

        ctx.font = "11px Arial";
        ctx.textAlign = "right";
        ctx.fillStyle = "#64748B";

        for (let i = 10; i <= 50; i += 10) {

            const y = top + chartHeight -
                (i / 50) * chartHeight;

            ctx.beginPath();

            ctx.strokeStyle = "#E2E8F0";
            ctx.lineWidth = 1;

            ctx.moveTo(left, y);
            ctx.lineTo(width - right, y);

            ctx.stroke();

            ctx.fillText(i, left - 8, y + 4);

        }


        /* BAR DIMENSIONS */

        const groupWidth = chartWidth / months.length;

        const barWidth = Math.min(12, groupWidth * 0.22);

        const gap = 2;


        /* DRAW THREE YEARS */

        months.forEach((month, index) => {

            const center =
                left + groupWidth * (index + 0.5);


            const values = [

                {
                    value: data2024[index],
                    color: colors.year2024,
                    position: -barWidth - gap
                },

                {
                    value: data2025[index],
                    color: colors.year2025,
                    position: 0
                },

                {
                    value: data2026[index],
                    color: colors.year2026,
                    position: barWidth + gap
                }

            ];


            /* DRAW BARS */

            values.forEach(item => {

                const barHeight =
                    (item.value / 50) * chartHeight;

                ctx.fillStyle = item.color;

                ctx.fillRect(

                    center + item.position - barWidth / 2,

                    top + chartHeight - barHeight,

                    barWidth,

                    barHeight

                );

            });


            /* MONTH LABELS */

            ctx.fillStyle = "#64748B";
            ctx.textAlign = "center";
            ctx.font = "10px Arial";

            ctx.fillText(
                month,
                center,
                height - 10
            );

        });

    }


    /* CHART LEGEND */

    function drawLegend() {

        const legend = document.getElementById("chartLegend");

        if (!legend) return;

        legend.innerHTML = `

            <span>
                <i class="orange"></i>
                2024
            </span>

            <span>
                <i class="blue"></i>
                2025
            </span>

            <span>
                <i class="gray"></i>
                2026
            </span>

        `;

    }


    /* INITIALIZE CHART */

    drawChart();

    drawLegend();


    /* RESPONSIVE CHART */

    window.addEventListener("resize", drawChart);


    /* CHART BUTTON */

    const chartBtn = document.getElementById("chartBtn");

    if (chartBtn) {

        chartBtn.addEventListener("click", function () {

            drawChart();

        });

    }

}