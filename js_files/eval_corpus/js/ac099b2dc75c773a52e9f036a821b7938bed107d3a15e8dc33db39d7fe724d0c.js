
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array.numeric = 129;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v10 = ("undefined").constructor.fromCharCode(undefined).concat(a4);
FuzzerInjectionPoint(4);
    const v14 = {

        valueOf(a12) {
FuzzerInjectionPoint(6);
            const v13 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(12);
            return Uint8Array;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    v10.localeCompare(a5, a4, Uint8Array);
FuzzerInjectionPoint(16);
    return v10;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f2(f2, f2, f2);