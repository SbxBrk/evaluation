
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(3939);
FuzzerInjectionPoint(2);
const v3 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(3);
v3.parameters = v2;
FuzzerInjectionPoint(4);
let v4 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(5);
const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(11);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(12);
    const v10 = a9.constructor;
FuzzerInjectionPoint(13);
    let v11;
FuzzerInjectionPoint(14);
    try { v11 = new v10(v3); } catch (e) {}
FuzzerInjectionPoint(15);
    return v11;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f6(v5, f6, v4);