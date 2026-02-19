
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
        return a2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v8 = f4(a2, f0, f4);
FuzzerInjectionPoint(6);
    const v9 = v8 ?? v8;
FuzzerInjectionPoint(7);
    function f10(a11) {
FuzzerInjectionPoint(8);
        return a11;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f10(v9);
FuzzerInjectionPoint(11);
    const v13 = a3 ?? a3;
FuzzerInjectionPoint(12);
    const v14 = v13 ?? v13;
FuzzerInjectionPoint(13);
    const v15 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(19);
    const v16 = {};
FuzzerInjectionPoint(20);
    return v14;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f0(f0, f0, f0);
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(25);
f0();