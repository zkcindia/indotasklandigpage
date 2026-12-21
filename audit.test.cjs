const assert=require('node:assert/strict'), test=require('node:test'),fs=require('node:fs');
const source=fs.readFileSync('src/components/pages/ContactUs.jsx','utf8');
const body=source.slice(source.indexOf('const handleSubmit'),source.indexOf('  return (\n    <div'));
async function run(changes={},fail=false,loading=false){
 const posts=[],alerts=[],states=[],resets=[];
 const data={name:' QA ',email:'qa@example.com',phone:'+91 12345 67890',message:'[QA-TEST] & <sample>',...changes};
 const handler=Function('formData','loading','setLoading','setFormData','alert','axios',body+';return handleSubmit')(data,loading,x=>states.push(x),x=>resets.push(x),x=>alerts.push(x),{post:async(...args)=>{posts.push(args);if(fail)throw Error();return {data:{message:'ok'}}}});
 await handler({preventDefault(){}});
 return {posts,alerts,states,resets};
}
for(const [key,value] of [['name','   '],['message','  '],['email',''],['phone','abc'],['phone','123456'],['phone','1'.repeat(16)],['phone','+1234a5678']])test(key+' invalid '+value.length,async()=>{let r=await run({[key]:value});assert.equal(r.posts.length,0);assert.equal(r.alerts.length,1)});
for(const phone of ['1234567','1'.repeat(15),'+91 12345 67890'])test('valid '+phone.length,async()=>{let r=await run({phone});assert.equal(r.posts.length,1);assert.equal(r.posts[0][1].name,'QA');assert.equal(r.posts[0][1].message,'[QA-TEST] & <sample>');assert.deepEqual(r.states,[true,false]);assert.equal(r.resets[0].name,'');assert.deepEqual(r.alerts,['ok'])});
test('offline retains draft',async()=>{let r=await run({},true);assert.deepEqual(r.states,[true,false]);assert.equal(r.resets.length,0);assert.match(r.alerts[0],/Failed/)});
test('already loading',async()=>assert.equal((await run({},false,true)).posts.length,0));
test('labels',()=>{for(const k of ['name','email','phone','message'])for(const attr of ['htmlFor','id'])assert.ok(source.includes(attr+'="contact-'+k+'"'))});
test('SEO and icon',()=>{const h=fs.readFileSync('index.html','utf8');assert.match(h,/name="description"/);assert.match(h,/image\/png/);assert.match(fs.readFileSync('src/components/pages/Features.jsx','utf8'),/<h1 /)});
