/**
 * os module
 * cpu infor
 * memory
 */
import * as os from 'node:os';

// cpu info
const cpus = os.cpus();

// console.log(cpus);
function runOsDemo() {
  console.log('platform', os.platform());
  console.log('architecture', os.arch());
  console.log('os type', os.type());
  console.log('os release', os.release());
  console.log('home directory', os.homedir());
  console.log('temp directory', os.tmpdir());
  console.log('uptime', os.uptime() / (60 * 60 * 24), 'days');
  console.log('cpu count', cpus.length);
  if (cpus.length > 0) {
    console.log('cpu model', cpus[0]!.model);
    console.log('cpu speed', cpus[0]!.speed);
  }
  console.log('Total memory', os.totalmem() / (1024 * 1024 * 1024), 'GB');
  console.log('Free memory', os.freemem() / (1024 * 1024 * 1024), 'GB');
  // console.log(os.EOL);
}

runOsDemo();
