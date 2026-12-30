const fs = require("fs");
const os = require("os");

fs.appendFileSync("assets/output.txt", "\nSecond line");

const exists = fs.existsSync("assets/output.txt");
console.log(exists);

const entries = fs.readdirSync("assets");
console.log(entries);

const buf = Buffer.from("Hello, Node!");
console.log(buf);

const buf2 = Buffer.alloc(8, 0xff);
console.log(buf2);

const decoded = Buffer.from("ZnJlZUNvZGVDYW1w", "base64").toString("utf8");

console.log(decoded);

const crypto = require("crypto");

const random = crypto.randomBytes(16).toString("hex");

console.log(random);

const id = crypto.randomUUID();
console.log(id); // e.g. 110e8400-e29b-41d4-a716-446655440000

// Operating system information
console.log(os.platform());
console.log(os.arch());
console.log(os.hostname());

// Memory and uptime information
console.log(os.totalmem());
console.log(os.freemem());
console.log(os.uptime());

console.log(os.cpus().length); // e.g. 8

const path = require("path");
const fullPath = path.join(__dirname, "assets", "poem.txt");
console.log(fullPath);

const filePath = "assets/poem.txt";

console.log(path.basename(filePath));
console.log(path.dirname(filePath));
console.log(path.extname(filePath));

console.log(path.join("assets", "..", "server.js")); // assets/../server.js → assets/../server.js (relative)
console.log(path.resolve("assets", "..", "server.js")); // /absolute/path/to/server.js

const parts = path.parse("/home/user/assets/poem.txt");
console.log(parts);
// { root: '/', dir: '/home/user/assets', base: 'poem.txt', ext: '.txt', name: 'poem' }

console.log(process.version);
console.log(process.platform);
console.log(process.env.NODE_ENV);

// run with: node server.js hello world
console.log(process.argv); // [ '/path/to/node', '/path/to/server.js', 'hello', 'world' ]
console.log(process.argv[2]); // 'hello'

process.stdout.write("Hello ");
process.stdout.write("World\n"); // newline only when you add \n
process.stderr.write("Something went wrong\n");
process.stdout.write("Hello from stdout\n");
process.stderr.write("Hello from stderr\n");

// const readable = fs.createReadStream("assets/poem.txt", { encoding: "utf8" });

// readable.on("data", (chunk) => {
//   console.log(chunk);
// });

// readable.on("end", () => {
//   console.log("Done reading");
// });

// const writable = fs.createWriteStream("assets/stream-output.txt");
// writable.write("First chunk\n");
// writable.write("Second chunk\n");
// writable.end();

const readable = fs.createReadStream("assets/poem.txt");
const writable = fs.createWriteStream("assets/stream-output.txt");
readable.pipe(writable);