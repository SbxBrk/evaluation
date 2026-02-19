
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    for (let i5 = 0, i6 = 10;

        (() => {
FuzzerInjectionPoint(4);
            const v7 = i5 < i6;
FuzzerInjectionPoint(5);
            v7 && v7;
FuzzerInjectionPoint(6);
            return v7;
FuzzerInjectionPoint(7);
        })();

        i5++, i6--) {
FuzzerInjectionPoint(9);
        const v16 = new WeakMap(a2);
FuzzerInjectionPoint(10);
        v16.has();
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v18 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);
f0();
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(23);
f0();