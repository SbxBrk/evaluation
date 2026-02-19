
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(2);
/(a(?:b)foo|(bar|baz)|quux)/vgiy;
FuzzerInjectionPoint(3);
/a[bc]d/usgy;
FuzzerInjectionPoint(4);
let v10 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(5);
const v11 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(11);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(12);
    const v16 = a15.constructor;
FuzzerInjectionPoint(13);
    let v17;
FuzzerInjectionPoint(14);
    try { v17 = new v16(v0); } catch (e) {}
FuzzerInjectionPoint(15);
    return v17;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f12(f12(f12, BigInt64Array, v11), f12, v10);