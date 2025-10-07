const si = require('systeminformation');

function sendStatus(req, res) {
    try {
        res.sendStatus(200);
    } catch(err) {
        console.log(err);

        res.sendStatus(500);
    }
}

async function fetchPayload() {
  try {
    // Get temperature, CPU load, and disk usage
    const [tempData, cpuData, diskData] = await Promise.all([
      si.cpuTemperature(),
      si.currentLoad(),
      si.fsSize()
    ]);

    // Calculate disk usage % (average if multiple disks)
    const diskPercent =
      diskData.length > 0
        ? diskData.reduce((a, b) => a + b.use, 0) / diskData.length
        : 0;

    return {
      temp: tempData.main || 0,        // °C
      cpu: cpuData.currentload || 0,   // %
      disk: diskPercent.toFixed(1)     // %
    };
  } catch (err) {
    console.error('Error fetching system info:', err);
    return { temp: 0, cpu: 0, disk: 0 };
  }
}

async function sendData(req, res) {
    try {
        const payload = await fetchPayload();

        res.json(payload);
    } catch(err) {
        console.log(err);

        res.sendStatus(500);
    }
}

module.exports = {
    sendStatus,
    sendData
}