
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f5(a6) {
FuzzerInjectionPoint(5);
    const v9 = {

        [f5](a8) {
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v9[65536] = f0;
FuzzerInjectionPoint(10);
    v9.f = v9;
FuzzerInjectionPoint(11);
    const v10 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(17);
    const t20 = -4294967295;
FuzzerInjectionPoint(18);
    t20[65536] = BigUint64Array;
FuzzerInjectionPoint(19);
    return f0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f5(f0);
FuzzerInjectionPoint(22);
f5();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(24);
f5(BigUint64Array);