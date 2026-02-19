
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        const v2 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(10);
        const v3 = v2.exports;
FuzzerInjectionPoint(11);
        function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(12);
            a5 + a8;
FuzzerInjectionPoint(13);
            return v2;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        f4(f4, this, v3, v3);
FuzzerInjectionPoint(16);
    } catch(e11) {
FuzzerInjectionPoint(17);
        e11.stack;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
new F0();