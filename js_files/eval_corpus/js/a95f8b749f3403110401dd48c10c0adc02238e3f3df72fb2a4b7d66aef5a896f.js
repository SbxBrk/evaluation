
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(2938, { maxByteLength: 1179478500 });
FuzzerInjectionPoint(2);
const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(8);
function f6(a7, a8) {
FuzzerInjectionPoint(9);
    const v11 = new Int32Array(v4);
FuzzerInjectionPoint(10);
    function f12(a13, a14) {
FuzzerInjectionPoint(11);
        return a13;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f12[Symbol.species] = Int16Array;
FuzzerInjectionPoint(14);
    v11.constructor = f12;
FuzzerInjectionPoint(15);
    return v11.slice();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v5.constructor = f6;
FuzzerInjectionPoint(18);
const t21 = v5.constructor;
FuzzerInjectionPoint(19);
t21(v4, f6, 2938);