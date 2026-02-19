
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
function F4() {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function F6(a8) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function F9(a11, a12, a13) {
FuzzerInjectionPoint(9);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v14 = new F9(F4, F4, F4);
FuzzerInjectionPoint(12);
const v16 = new Int32Array();
FuzzerInjectionPoint(13);
for (const v19 in v16) {
FuzzerInjectionPoint(14);
    try { v14.asIntN(v0, v19, Int32Array); } catch (e) {}
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v21 = new BigInt64Array(129);
FuzzerInjectionPoint(17);
const v24 = new Uint16Array(3654);
FuzzerInjectionPoint(18);
const v25 = v24.join(v21);
FuzzerInjectionPoint(19);
const v27 = [4,129,4294967295,127,536870888,65537,-34973,-2147483648,-58606,-2147483647];
FuzzerInjectionPoint(20);
const v28 = [-16787,-1098236850];
FuzzerInjectionPoint(21);
function F29(a31, a32) {
FuzzerInjectionPoint(22);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(23);
    this.f = a31;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
([v27,v28,[v27,-5.67946533095471e+306,0.7445986454425726,v28],-207.33561035990272])[4];
FuzzerInjectionPoint(26);
[-207.33561035990272,v28,v25,F4,129];
FuzzerInjectionPoint(27);
const v40 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(33);
const v41 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(39);
const v42 = {};
FuzzerInjectionPoint(40);
gc();