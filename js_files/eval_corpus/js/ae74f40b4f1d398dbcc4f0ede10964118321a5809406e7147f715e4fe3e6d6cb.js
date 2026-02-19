
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Date();
FuzzerInjectionPoint(2);
const v8 = new Float32Array(257);
FuzzerInjectionPoint(3);
function f9() {
FuzzerInjectionPoint(4);
    for (const v10 in v3) {
FuzzerInjectionPoint(5);
        const t4 = 1294;
FuzzerInjectionPoint(6);
        t4[-1] = v8;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    v3.__proto__ = v8;
FuzzerInjectionPoint(9);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(10);
        const v13 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x0D, 0x01, 0x7C, 0x01, 0x44, 0x00, 0x00, 0x00, 0x00,

            0x00, 0x00, 0x10, 0x40, 0x0B, 0x07, 0x07, 0x01, 0x03, 0x77,

            0x67, 0x30, 0x03, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x01, 0x00,

        ])));
FuzzerInjectionPoint(17);
        const v15 = v13.exports.wg0;
FuzzerInjectionPoint(18);
        const v16 = v15.valueOf(v13, v15);
FuzzerInjectionPoint(19);
        v16 * v16;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f9();
FuzzerInjectionPoint(23);
f9();
FuzzerInjectionPoint(24);
f9();