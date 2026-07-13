import crypto from 'node:crypto';
// built in nodejs moduke system
// security related tasks
// creating uuid and hash
// creating secure token
//hashing data
// to verify of the data was not changed
// encrypt/decrypt

// crypto.randomUUID(); // create uuid
// universally unique identifier
// unique id , most used for session id, transaction id, order id, etc

const requestId = crypto.randomUUID();
console.log(requestId);

// randomBytes() - generate random bytes
// password reset token
// email verification token
// session secret , api key
const token = crypto.randomBytes(32).toString('hex');
console.log(token, token.length);

// createHash() - create hash of the data
// hashing is one way function, cannot be reversed
// used to verify data integrity
// used to store password securely
const data = 'my password';
const hash = crypto.createHash('sha256').update(data).digest('hex');
console.log(hash);

// createHmac() - create hash with secret key
// used to verify data integrity and authenticity
// webhook
// signed token
const secretKey = 'my secret key';
const hmac = crypto.createHmac('sha256', secretKey).update(data).digest('hex');
console.log(hmac);

const signatureVerify = crypto.createHmac('sha256', secretKey).update(data).digest('hex');
console.log(signatureVerify === hmac); // true
