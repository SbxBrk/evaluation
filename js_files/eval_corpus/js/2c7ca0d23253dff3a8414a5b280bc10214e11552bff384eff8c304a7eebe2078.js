
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return 408.23943335869194;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F4(a6) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    this.b = a6;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F4(0.5630336236190449);
FuzzerInjectionPoint(9);
new F4(-0.0);
FuzzerInjectionPoint(10);
const v9 = new F4(0.5630336236190449);
FuzzerInjectionPoint(11);
for (const v10 in v9) {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
[-3.199595894393249e+306,1000000.0,-Infinity,1000000000.0,5.288513407323405e+307,0.5073742674883923,1.8030663254410424,0.8695034762691274,1.1514549494448616,-2.2250738585072014e-308];
FuzzerInjectionPoint(14);
[879475.1011321645,-3.0,-27.023233768350224,-1.0,1.7976931348623157e+308];
FuzzerInjectionPoint(15);
[4.0,0.8708762392894513,-2.220446049250313e-16,-3.0,1.0422491207698492,-1000000000.0];
FuzzerInjectionPoint(16);
new Int32Array(1024);
FuzzerInjectionPoint(17);
const v22 = BigInt64Array?.valueOf;
FuzzerInjectionPoint(18);
try { new v22(); } catch (e) {}
FuzzerInjectionPoint(19);
new BigInt64Array(129);
FuzzerInjectionPoint(20);
new Uint8Array(512);
FuzzerInjectionPoint(21);
Uint16Array.length;
FuzzerInjectionPoint(22);
new Uint16Array(3654);
FuzzerInjectionPoint(23);
6 >> 6;
FuzzerInjectionPoint(24);
const v35 = new Float32Array(6);
FuzzerInjectionPoint(25);
try { v35.map(v35); } catch (e) {}
FuzzerInjectionPoint(26);
new Int16Array(3847);
FuzzerInjectionPoint(27);
const v40 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(28);
v40[9] = v40;
FuzzerInjectionPoint(29);
const v41 = [-16787,-1098236850];
FuzzerInjectionPoint(30);
const v42 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(31);
function F43(a45, a46) {
FuzzerInjectionPoint(32);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(33);
    try { a45.toString(); } catch (e) {}
FuzzerInjectionPoint(34);
    try { a46.unshift(v41); } catch (e) {}
FuzzerInjectionPoint(35);
    this.f = a45;
FuzzerInjectionPoint(36);
    this.g = a45;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
new F43(v41, v40);
FuzzerInjectionPoint(39);
new F43(v40, v40);
FuzzerInjectionPoint(40);
const v51 = new F43(v40, v40);
FuzzerInjectionPoint(41);
1e-15 + 1e-15;
FuzzerInjectionPoint(42);
0.7445986454425726 >> 0.7445986454425726;
FuzzerInjectionPoint(43);
([v51,v41,[v40,1e-15,0.7445986454425726,v41,-207.33561035990272],-207.33561035990272,v42])[4];
FuzzerInjectionPoint(44);
[-207.33561035990272,v41];
FuzzerInjectionPoint(45);
const v64 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(53);
try { v64.constructor(6); } catch (e) {}
FuzzerInjectionPoint(54);
v64.exports;
FuzzerInjectionPoint(55);
const t60 = /()7/dvsgi;
FuzzerInjectionPoint(56);
t60[268435439] ??= -2028408876;
FuzzerInjectionPoint(57);
const v73 = { 15: -532849.2521237191, ..."TeAz", 1065736410: 1000000000.0 };
FuzzerInjectionPoint(58);
gc();