
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.b = 1793018432;
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 25; v3++) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    this.e = 1793018432;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
Object.defineProperty(F0, Symbol, { configurable: true, enumerable: true, value: F0 });
FuzzerInjectionPoint(9);
const v8 = new F0();
FuzzerInjectionPoint(10);
new F0();
FuzzerInjectionPoint(11);
if (F0 <= F0) {
FuzzerInjectionPoint(12);
    "string" in F0;
FuzzerInjectionPoint(13);
    const v14 = %WasmStruct();
FuzzerInjectionPoint(14);
} else {
FuzzerInjectionPoint(15);
    const t14 = "string";
FuzzerInjectionPoint(16);
    t14[v8] <<= "string";
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
function f21(a22, a23) {
FuzzerInjectionPoint(19);
    const v25 = {};
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v29 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

    0x05, 0x03, 0x01, 0x04, 0x09, 0x06, 0x08, 0x01, 0x7E, 0x01,

    0x42, 0x80, 0x80, 0x7C, 0x0B, 0x07, 0x0D, 0x02, 0x03, 0x77,

    0x67, 0x30, 0x03, 0x00, 0x03, 0x77, 0x74, 0x30, 0x01, 0x00,

    0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

])));
FuzzerInjectionPoint(29);
const v35 = {};
FuzzerInjectionPoint(30);
v35.execution = 5;
FuzzerInjectionPoint(31);
gc(v35);