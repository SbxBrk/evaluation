
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = gc();
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    function f5(a6) {
FuzzerInjectionPoint(6);
        a6 ?? a6;
FuzzerInjectionPoint(7);
        const v10 = {

            set b(a9) {
FuzzerInjectionPoint(9);
                Uint8ClampedArray.c = a6;
FuzzerInjectionPoint(10);
            },

        };
FuzzerInjectionPoint(12);
        return v10;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v11 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(20);
    v11.exports;
FuzzerInjectionPoint(21);
    f5();
FuzzerInjectionPoint(22);
    return Uint8ClampedArray;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f4();
FuzzerInjectionPoint(25);
f4();
FuzzerInjectionPoint(26);
new Float64Array(v2);
FuzzerInjectionPoint(27);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(28);
f4();