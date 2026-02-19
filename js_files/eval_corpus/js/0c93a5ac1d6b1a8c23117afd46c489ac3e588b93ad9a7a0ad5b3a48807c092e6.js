
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f8(a9, a10, a11, a12) {
FuzzerInjectionPoint(2);
    return f8;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f8.prototype = f8;
FuzzerInjectionPoint(5);
const v13 = f8(f8, f8, f8, f8);
FuzzerInjectionPoint(6);
const v14 = f8(908645133, v13, v13, v13);
FuzzerInjectionPoint(7);
try { v14.apply(-6, v14); } catch (e) {}
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(9);
f8(f8, f8, f8, f8);
FuzzerInjectionPoint(10);
~-9223372036854775807;
FuzzerInjectionPoint(11);
function f20(a21) {
FuzzerInjectionPoint(12);
    const v24 = {

        [f20](a23) {
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    const v25 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(22);
    return v25;
FuzzerInjectionPoint(23);
}