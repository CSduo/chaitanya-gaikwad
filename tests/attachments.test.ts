import {test} from "node:test";
import assert from "node:assert/strict";
import {POST} from "../app/api/upload/route";

test("A production form cannot hand off a temporary attachment as stored", async()=>{
 // This file is run in isolation with no connected providers.
 delete process.env.DATABASE_URL;
 const env:Record<string,string|undefined>=process.env;
 env.NODE_ENV="production";
 const data=new FormData();
 data.set("file",new File(["%PDF-1.4\n%%EOF"],"sample.pdf",{type:"application/pdf"}));
 const res=await POST(new Request("http://localhost/api/upload",{method:"POST",body:data}));
 assert.equal(res.status,503);
 const result=await res.json();
 assert.equal(result.ok,false);
 assert.equal(result.fileId,undefined);
});
