
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
let v2 = "9007199254740990";
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    return v2;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
v2 = "m";
FuzzerInjectionPoint(8);
const v8 = %WasmStruct();
FuzzerInjectionPoint(9);
new BigInt64Array(4);
FuzzerInjectionPoint(10);
new Uint16Array(1629);
FuzzerInjectionPoint(11);
const v16 = new Float64Array();
FuzzerInjectionPoint(12);
new Int32Array(1024);
FuzzerInjectionPoint(13);
const v22 = BigInt64Array.valueOf;
FuzzerInjectionPoint(14);
try { v22(); } catch (e) {}
FuzzerInjectionPoint(15);
new BigInt64Array(129);
FuzzerInjectionPoint(16);
new Uint8Array(512);
FuzzerInjectionPoint(17);
Uint16Array.length;
FuzzerInjectionPoint(18);
const v33 = new Float32Array(6);
FuzzerInjectionPoint(19);
try { v33.map(v33); } catch (e) {}
FuzzerInjectionPoint(20);
new Int16Array(3847);
FuzzerInjectionPoint(21);
const v38 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(22);
v38[9] = v38;
FuzzerInjectionPoint(23);
const v39 = [-16787,-1098236850];
FuzzerInjectionPoint(24);
const v40 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(25);
function F41(a43, a44) {
FuzzerInjectionPoint(26);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
new F41(v38, v38);
FuzzerInjectionPoint(29);
const v46 = new F41(v38, v38);
FuzzerInjectionPoint(30);
const v47 = {

    apply: f0,

    get: f0,

    getOwnPropertyDescriptor: f0,

    getPrototypeOf: f0,

    ownKeys: f3,

};
FuzzerInjectionPoint(37);
new Proxy(v16, v47);
FuzzerInjectionPoint(38);
1e-15 + 1e-15;
FuzzerInjectionPoint(39);
0.7445986454425726 >> 0.7445986454425726;
FuzzerInjectionPoint(40);
([v46,v39,[v38,1e-15,0.7445986454425726,v39,-207.33561035990272],-207.33561035990272,v40])[4];
FuzzerInjectionPoint(41);
[-207.33561035990272,v39];
FuzzerInjectionPoint(42);
const v62 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(50);
/()7/dvsgi;
FuzzerInjectionPoint(51);
Math.exp(BigInt64Array);
FuzzerInjectionPoint(52);
BigInt64Array - 0.5691699187987372;
FuzzerInjectionPoint(53);
gc();