
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(2);
v1.parameters = Int32Array;
FuzzerInjectionPoint(3);
let v2 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(4);
const v3 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(10);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(11);
    const v8 = a7.constructor;
FuzzerInjectionPoint(12);
    let v9;
FuzzerInjectionPoint(13);
    try { v9 = new v8(v1); } catch (e) {}
FuzzerInjectionPoint(14);
    return v9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f4(v3, f4, v2);