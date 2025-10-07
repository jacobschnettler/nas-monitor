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
    const tempData = await si.cpuTemperature();
    const loadData = await si.currentLoad();
    const disks = await si.fsSize();

    const temp = tempData.main || 0;
    const cpu = loadData.currentload || 0;

    const rootDisk = disks.find(d => d.mount === '/');
    const disk = rootDisk ? rootDisk.use : (disks[0]?.use || 0);

    return {
      temp: parseFloat(temp.toFixed(1)),
      cpu: parseFloat(cpu.toFixed(1)),
      disk: parseFloat(disk.toFixed(1))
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