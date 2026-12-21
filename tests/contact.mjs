import assert from "node:assert/strict";
import ts from "typescript";
import {readFileSync} from "node:fs";
import {runInNewContext} from "node:vm";

// Simulate the mail provider in isolation. No network access or real credentials.
const source = readFileSync(new URL("../app/api/contact/route.ts", import.meta.url), "utf8");
const env = {VERCEL: "1"};
const api = {};
let accepted = true;
let delivery;
runInNewContext(ts.transpileModule(source, {
  compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS }
}).outputText, {
 exports: api, process:{env}, TextDecoder, Response, AbortSignal,
 require: () => ({person:{email:"owner@example.org"}}),
 fetch: async (url,options) => {delivery={url,...JSON.parse(options.body)};return {ok:accepted}}
});
const url="https://portfolio.example.org";
async function post(ip, body={email:"visitor@example.org", message:"Hello!"}, origin=url) {
 const req = new Request(url+"/api/contact", {method:"POST", headers:{host:"portfolio.example.org",origin,"content-type":"application/json","x-vercel-forwarded-for":ip}, body:JSON.stringify(body)});
 return (await api.POST(req)).status;
}
assert.equal(await post("a",undefined,"https://outside.example.org"),403);
assert.equal(await post("a",{email:"x",message:"test"}),400);
assert.equal(await post("a",{message:"a".repeat(20000)}),413);
assert.equal(await post("a"),503);
env.RESEND_API_KEY="mock";
env.CONTACT_FROM="sender@example.org";
assert.equal(await post("a"),202);
assert.equal(delivery.reply_to,"visitor@example.org");
assert.deepEqual(delivery.to,["owner@example.org"]);
assert.equal(await post("a"),429);
accepted=false;
assert.equal(await post("b"),502);
console.log("Contact handler checks passed with mock delivery.");
