
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.c = -834326045;
FuzzerInjectionPoint(4);
    this.d = -834326045;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v3 = new F0();
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
v3.f = 1000000000.0;
FuzzerInjectionPoint(10);
const v15 = { execution: "async", type: "minor" };
FuzzerInjectionPoint(11);
gc(v15);
FuzzerInjectionPoint(12);
const v19 = new F0();
FuzzerInjectionPoint(13);
1000000000.0 || v19;
FuzzerInjectionPoint(14);
try {
FuzzerInjectionPoint(15);
    SharedArrayBuffer.slice(-15, v15);
FuzzerInjectionPoint(16);
} catch(e23) {
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
new BigUint64Array(20);
FuzzerInjectionPoint(19);
new Int8Array(73);
FuzzerInjectionPoint(20);
const v32 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));