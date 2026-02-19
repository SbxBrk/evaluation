
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array();
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    a3--;
FuzzerInjectionPoint(4);
    const v8 = a3 >>> (a3 == a3);
FuzzerInjectionPoint(5);
    a3 ^ a3;
FuzzerInjectionPoint(6);
    try { new Uint8Array(); } catch (e) {}
FuzzerInjectionPoint(7);
    for (let v12 = 0; v12 < 5; v12++) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v13 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(15);
    const v17 = {

        [a3](a15, a16) {
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    v17.h = a5;
FuzzerInjectionPoint(20);
    v8.c = v17;
FuzzerInjectionPoint(21);
    return a4;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
const v18 = f2(v1);
FuzzerInjectionPoint(24);
f2(f2, v18, f2);
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(26);
f2(v1, Uint16Array, v18);