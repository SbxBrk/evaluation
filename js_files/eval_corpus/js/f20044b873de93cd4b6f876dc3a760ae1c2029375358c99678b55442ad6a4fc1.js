
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        return 23588 / f2;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    function f8() {
FuzzerInjectionPoint(6);
        function f9(a10) {
FuzzerInjectionPoint(7);
            try {
FuzzerInjectionPoint(8);
                const v11 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));
FuzzerInjectionPoint(14);
                const v12 = v11.exports;
FuzzerInjectionPoint(15);
                function f13(a14, a15, a16, a17) {
FuzzerInjectionPoint(16);
                    return a14 + a17;
FuzzerInjectionPoint(17);
                }
FuzzerInjectionPoint(18);
                f13(f13, 233, v12, v12);
FuzzerInjectionPoint(19);
            } catch(e20) {
FuzzerInjectionPoint(20);
                Object.defineProperty(e20, a10, { enumerable: true, set: f2 });
FuzzerInjectionPoint(21);
                e20.stack;
FuzzerInjectionPoint(22);
            }
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        return f9;
FuzzerInjectionPoint(25);
    }
FuzzerInjectionPoint(26);
    function f22(a23) {
FuzzerInjectionPoint(27);
        return a23;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    Object.defineProperty(f2, "toString", { get: f8, set: f22 });
FuzzerInjectionPoint(30);
    f2();
FuzzerInjectionPoint(31);
    return f22;
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f1();
FuzzerInjectionPoint(34);
f1();