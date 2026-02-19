
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function F3(a5) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    try { this(); } catch (e) {}
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function F7(a9, a10, a11) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
    this?.constructor;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F7(F0, F0, F0);
FuzzerInjectionPoint(13);
Int32Array.BYTES_PER_ELEMENT = Int32Array;
FuzzerInjectionPoint(14);
new Int32Array();
FuzzerInjectionPoint(15);
BigInt64Array.sticky = BigInt64Array;
FuzzerInjectionPoint(16);
BigInt64Array.valueOf;
FuzzerInjectionPoint(17);
const v20 = new BigInt64Array(129);
FuzzerInjectionPoint(18);
const v23 = new Uint16Array(3654);
FuzzerInjectionPoint(19);
const v24 = v23.join(v20);
FuzzerInjectionPoint(20);
new Float32Array(6);
FuzzerInjectionPoint(21);
Int16Array.BYTES_PER_ELEMENT = Int16Array;
FuzzerInjectionPoint(22);
new Int16Array(3847);
FuzzerInjectionPoint(23);
const v31 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(24);
const v32 = [-16787,-1098236850];
FuzzerInjectionPoint(25);
try { v32.reduceRight(Float32Array); } catch (e) {}
FuzzerInjectionPoint(26);
[1073741824,36407,-29042,-10,-39735];
FuzzerInjectionPoint(27);
function F35(a37, a38) {
FuzzerInjectionPoint(28);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(29);
    a38[1];
FuzzerInjectionPoint(30);
    const v40 = a38.unshift(v32);
FuzzerInjectionPoint(31);
    v40 / v40;
FuzzerInjectionPoint(32);
    this.f = a37;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
([v31,v32,[v31,-5.67946533095471e+306,0.7445986454425726,v32],-207.33561035990272])[4];
FuzzerInjectionPoint(35);
[-207.33561035990272,v32,v24,F0,129];
FuzzerInjectionPoint(36);
const v49 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(42);
v49.b = v49;
FuzzerInjectionPoint(43);
v49 ?? v49;
FuzzerInjectionPoint(44);
/()7/dvsgi;
FuzzerInjectionPoint(45);
const v54 = {};
FuzzerInjectionPoint(46);
gc();