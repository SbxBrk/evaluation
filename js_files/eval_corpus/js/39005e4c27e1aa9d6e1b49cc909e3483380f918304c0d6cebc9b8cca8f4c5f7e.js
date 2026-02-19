
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 2554;
FuzzerInjectionPoint(2);
v0 += Int8Array;
FuzzerInjectionPoint(3);
gc();
FuzzerInjectionPoint(4);
new Uint32Array(v0);
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    const v7 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(12);
    const v8 = v7.exports;
FuzzerInjectionPoint(13);
    const v11 = {

        set b(a10) {
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    return v8[4];
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f6();
FuzzerInjectionPoint(20);
f6();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(22);
f6();