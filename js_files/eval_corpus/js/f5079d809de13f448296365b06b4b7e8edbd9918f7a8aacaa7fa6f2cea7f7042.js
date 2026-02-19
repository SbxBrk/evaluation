
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(3);
        v2++;
FuzzerInjectionPoint(4);
        const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x0D, 0x01, 0x7C, 0x01, 0x44, 0x00, 0x00, 0x00, 0x00,

            0x00, 0x00, 0x10, 0x40, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77,

            0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(11);
        const v7 = v5.exports.wg0;
FuzzerInjectionPoint(12);
        const v8 = v7.valueOf(v5, v7);
FuzzerInjectionPoint(13);
        v8 * v8;
FuzzerInjectionPoint(14);
        let v10 = v2 - v2;
FuzzerInjectionPoint(15);
        v10--;
FuzzerInjectionPoint(16);
        v2 != (v10 << v10);
FuzzerInjectionPoint(17);
        try {
FuzzerInjectionPoint(18);
        const t0 = "5vs9K";
FuzzerInjectionPoint(19);
        t0(f1);
FuzzerInjectionPoint(20);
        } catch (e) {}
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f1();
FuzzerInjectionPoint(24);
f1();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(26);
f1();