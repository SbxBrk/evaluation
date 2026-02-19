
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    constructor(a2, a3) {
FuzzerInjectionPoint(3);
        const v4 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(12);
    for (let i11 = 0, i12 = 10;

        (() => {
FuzzerInjectionPoint(14);
            new C0(f5, (i12 % i12) <= (i11 instanceof f5));
FuzzerInjectionPoint(15);
            return i11;
FuzzerInjectionPoint(16);
        })();

        ) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return f5;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f5(C0, f5, C0);
FuzzerInjectionPoint(22);
f5(C0, C0, f5);
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(24);
f5(f5, f5, C0);