
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x04, 0x01, 0x70, 0x00, 0x0A,

        0x05, 0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x07, 0x01, 0x03,

        0x77, 0x74, 0x30, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01,

        0x00,

    ])));
FuzzerInjectionPoint(9);
    const v7 = v5.exports.wt0;
FuzzerInjectionPoint(10);
    const v8 = /W/dsgi;
FuzzerInjectionPoint(11);
    Object.defineProperty(v8, "e", { writable: true, configurable: true, value: v7 });
FuzzerInjectionPoint(12);
    v8.e;
FuzzerInjectionPoint(13);
    return a2;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v10 = f0(f0, f0, f0);
FuzzerInjectionPoint(16);
const v11 = f0();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(v11, v10, v11);