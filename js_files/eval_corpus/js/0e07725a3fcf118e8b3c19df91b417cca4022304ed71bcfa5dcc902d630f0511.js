
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(1024);
FuzzerInjectionPoint(2);
const v5 = BigInt64Array?.valueOf;
FuzzerInjectionPoint(3);
try { new v5(); } catch (e) {}
FuzzerInjectionPoint(4);
new BigInt64Array(129);
FuzzerInjectionPoint(5);
new Uint8Array(512);
FuzzerInjectionPoint(6);
Uint16Array.length;
FuzzerInjectionPoint(7);
new Uint16Array(3654);
FuzzerInjectionPoint(8);
6 >> 6;
FuzzerInjectionPoint(9);
const v18 = new Float32Array(6);
FuzzerInjectionPoint(10);
try { v18.map(v18); } catch (e) {}
FuzzerInjectionPoint(11);
new Int16Array(3847);
FuzzerInjectionPoint(12);
const v23 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(13);
v23[9] = v23;
FuzzerInjectionPoint(14);
const v24 = [-16787,-1098236850];
FuzzerInjectionPoint(15);
const v25 = [1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(16);
function F26(a28, a29) {
FuzzerInjectionPoint(17);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(18);
    try { a28.toString(); } catch (e) {}
FuzzerInjectionPoint(19);
    try { a29.unshift(v24); } catch (e) {}
FuzzerInjectionPoint(20);
    this.f = a28;
FuzzerInjectionPoint(21);
    this.g = a28;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
new F26(v24, v23);
FuzzerInjectionPoint(24);
new F26(v23, v23);
FuzzerInjectionPoint(25);
const v34 = new F26(v23, v23);
FuzzerInjectionPoint(26);
1e-15 + 1e-15;
FuzzerInjectionPoint(27);
0.7445986454425726 >> 0.7445986454425726;
FuzzerInjectionPoint(28);
([v34,v24,[v23,1e-15,0.7445986454425726,v24,-207.33561035990272],-207.33561035990272,v25])[4];
FuzzerInjectionPoint(29);
[-207.33561035990272,v24];
FuzzerInjectionPoint(30);
const v47 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x06, 0x7D, 0x7E, 0x7E, 0x7E, 0x7D, 0x7E, 0x00,

    0x60, 0x01, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x04, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(38);
try { v47.constructor(6); } catch (e) {}
FuzzerInjectionPoint(39);
v47.exports;
FuzzerInjectionPoint(40);
const t45 = /()7/dvsgi;
FuzzerInjectionPoint(41);
t45[268435439] ??= -2028408876;
FuzzerInjectionPoint(42);
const v56 = { 15: -532849.2521237191, ..."TeAz", 1065736410: 1000000000.0 };
FuzzerInjectionPoint(43);
gc();