
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
async function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    let v5;
FuzzerInjectionPoint(3);
    try { v5 = a3(); } catch (e) {}
FuzzerInjectionPoint(4);
    await v5;
FuzzerInjectionPoint(5);
    try {
FuzzerInjectionPoint(6);
        const v7 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(12);
        function f8() {
FuzzerInjectionPoint(13);
            return f1;
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        Object.defineProperty(v7, "findLastIndex", { writable: true, configurable: true, enumerable: true, get: f8 });
FuzzerInjectionPoint(16);
    } catch(e9) {
FuzzerInjectionPoint(17);
        e9.stack;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return a3;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1(Set, f1);