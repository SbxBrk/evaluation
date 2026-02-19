
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v7 = new Int32Array(3069);
FuzzerInjectionPoint(5);
    const v8 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(11);
    function f9() {
FuzzerInjectionPoint(12);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(13);
            v7[v10];
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        return f0;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    try { f9(); } catch (e) {}
FuzzerInjectionPoint(18);
    f9();
FuzzerInjectionPoint(19);
    f9();
FuzzerInjectionPoint(20);
    return a2;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const v15 = f0();
FuzzerInjectionPoint(23);
const v16 = f0();
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(25);
f0(v15, v16, f0);