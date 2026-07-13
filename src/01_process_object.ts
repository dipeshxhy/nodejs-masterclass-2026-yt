/**
 * env variable
 * command line arguments
 * read backend from env file
 * read secret - db urls, api keys, password, google auth etc
 * read cli arguments in scripts
 */

const nodeEnv = process.env.NODE_ENV ?? 'development';
//  always either string or undefined
const port = Number(process.env.PORT ?? 3000);

console.log(process.argv[2]);
/**
 * [
 * "node",
 * "C:\\Users\\user\\AppData\\Local\\Temp\\ts-node-transpile-only\\src\\01_process_object.ts",
 * "arg1",
 * "arg2"
 * ]
 */
import process from 'node:process';
const command = process.argv[2] ?? 'start';
// fail flag
// crash flag

const shouldFail = process.argv.includes('--fail');
const shouldCrash = process.argv.includes('--crash');

process.on('exit ', (code) => {
  console.log(`process finished with exit code ${code}`);
});
function runApp() {
  console.log({
    command,
  });
  if (shouldFail) {
    console.error('Manual failure triggered with --fail flag');
    process.exit(1); // exit with failure code
  }
  if (shouldCrash) {
    console.error('Manual crash triggered with --crash flag');
    process.exit(1); // exit with failure code
  }
}
runApp();
