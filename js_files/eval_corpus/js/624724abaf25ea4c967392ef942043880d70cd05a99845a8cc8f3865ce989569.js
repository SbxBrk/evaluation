
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9643,1938376074,7369,-2147483647,46579,268435441,2147483649,1647210609,-251756762,127];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return v0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
Int32Array.toString = f2;
FuzzerInjectionPoint(6);
const v3 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(7);
v3.parameters = Int32Array;
FuzzerInjectionPoint(8);
Int32Array[0] = Int32Array;
FuzzerInjectionPoint(9);
let v4 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(10);
const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(16);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(17);
    const v10 = a9.constructor;
FuzzerInjectionPoint(18);
    try { new v10(v3); } catch (e) {}
FuzzerInjectionPoint(19);
    return v4;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f6(v5, f6, v4);