
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(2);
    const v1 = new ArrayBuffer();
FuzzerInjectionPoint(3);
    function f2() {
FuzzerInjectionPoint(4);
        function f3() {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        class C4 extends f3 {

            p() {
FuzzerInjectionPoint(8);
                try {
FuzzerInjectionPoint(9);
                    const v6 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                        0x01, 0x00,

                    ])));
FuzzerInjectionPoint(15);
                    const v7 = v6.exports;
FuzzerInjectionPoint(16);
                    v7.f = v7;
FuzzerInjectionPoint(17);
                } catch(e8) {
FuzzerInjectionPoint(18);
                    e8.stack;
FuzzerInjectionPoint(19);
                }
FuzzerInjectionPoint(20);
            }

        }
FuzzerInjectionPoint(22);
        const v10 = new C4();
FuzzerInjectionPoint(23);
        v10.p();
FuzzerInjectionPoint(24);
        return ArrayBuffer;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    Object.defineProperty(v1, "constructor", { configurable: true, enumerable: true, get: f2 });
FuzzerInjectionPoint(27);
    v1.slice();
FuzzerInjectionPoint(28);
}