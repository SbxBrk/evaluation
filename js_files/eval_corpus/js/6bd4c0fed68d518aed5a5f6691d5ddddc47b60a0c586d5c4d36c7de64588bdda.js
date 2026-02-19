
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        a3 ?? a3;

        const v7 = {

            set b(a6) {
FuzzerInjectionPoint(6);
                Uint8ClampedArray.c = a3;

            },

        };
FuzzerInjectionPoint(9);
        return v7;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v8 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(17);
    v8.exports;
FuzzerInjectionPoint(18);
    f2();

    return Uint8ClampedArray;

}
FuzzerInjectionPoint(21);
f1();
FuzzerInjectionPoint(22);
f1();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(24);
f1();