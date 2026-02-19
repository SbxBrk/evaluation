
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
        23588 / f2;
FuzzerInjectionPoint(4);
        return f2;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f8() {
FuzzerInjectionPoint(7);
        function f9(a10) {
FuzzerInjectionPoint(8);
            try {
FuzzerInjectionPoint(9);
                const v11 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));
FuzzerInjectionPoint(15);
                const v12 = v11.exports;
FuzzerInjectionPoint(16);
                function f13(a14, a15, a16, a17) {
FuzzerInjectionPoint(17);
                    a14 + a17;
FuzzerInjectionPoint(18);
                    return a10;
FuzzerInjectionPoint(19);
                }
FuzzerInjectionPoint(20);
                f13(f13, 233, v12, v12);
FuzzerInjectionPoint(21);
            } catch(e20) {
FuzzerInjectionPoint(22);
                e20.stack;
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        return f9;
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    function f22(a23) {
FuzzerInjectionPoint(28);
        return f22;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    Object.defineProperty(f2, "toString", { get: f8, set: f22 });
FuzzerInjectionPoint(31);
    f2(233, f22, f22);
FuzzerInjectionPoint(32);
    return f2;
FuzzerInjectionPoint(33);
}
FuzzerInjectionPoint(34);
f1();
FuzzerInjectionPoint(35);
f1();