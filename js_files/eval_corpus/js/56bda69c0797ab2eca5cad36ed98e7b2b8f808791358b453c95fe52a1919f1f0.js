
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(3);
    const v10 = new Float64Array(439);
FuzzerInjectionPoint(4);
    for (const v11 of v10) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    try {
FuzzerInjectionPoint(7);
        const v20 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x0C,

            0x01, 0x60, 0x07, 0x7C, 0x7C, 0x7F, 0x7C, 0x7F, 0x7C, 0x7D,

            0x01, 0x7E, 0x03, 0x02, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05,

            0x01, 0x00, 0x06, 0x01, 0x00, 0x07, 0x06, 0x01, 0x02, 0x77,

            0x30, 0x00, 0x00, 0x09, 0x01, 0x00, 0x0A, 0x04, 0x01, 0x02,

            0x00, 0x0B,

        ])));
FuzzerInjectionPoint(15);
    } catch(e21) {
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    function f22(a23) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    [-7360,-1342431764,4294967296];
FuzzerInjectionPoint(20);
    const v25 = {};
FuzzerInjectionPoint(21);
}