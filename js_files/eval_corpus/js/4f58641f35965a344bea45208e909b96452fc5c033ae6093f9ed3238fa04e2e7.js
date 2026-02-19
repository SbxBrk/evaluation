
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Date();
FuzzerInjectionPoint(2);
function F5(a7, a8) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    this.c = a8;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F5(-871.178297847129, 877.1279588226589);
FuzzerInjectionPoint(7);
new F5(-871.178297847129, 3.0);
FuzzerInjectionPoint(8);
new F5(877.1279588226589, 877.1279588226589);
FuzzerInjectionPoint(9);
new Set();
FuzzerInjectionPoint(10);
const v19 = Array(3);
FuzzerInjectionPoint(11);
const v25 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0E,

    0x02, 0x60, 0x03, 0x7E, 0x7D, 0x7D, 0x00, 0x60, 0x04, 0x7E,

    0x7C, 0x7D, 0x7C, 0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00,

    0x05, 0x03, 0x01, 0x00, 0x07, 0x0D, 0x05, 0x02, 0x00, 0x00,

    0x00, 0x01, 0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01,

    0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(19);
v25.exports;
FuzzerInjectionPoint(20);
const v29 = new SharedArrayBuffer(3936, { maxByteLength: 1064247757 });
FuzzerInjectionPoint(21);
const v31 = new Int32Array(v29);
FuzzerInjectionPoint(22);
v31.set(v19);