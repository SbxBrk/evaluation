
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return this;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f6(a7) {
FuzzerInjectionPoint(7);
        function F8() {
FuzzerInjectionPoint(8);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
            const v10 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                0x01, 0x00,

            ])));
FuzzerInjectionPoint(15);
            const v11 = v10.exports;
FuzzerInjectionPoint(16);
            function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(17);
                try { a13(a16); } catch (e) {}
FuzzerInjectionPoint(18);
                function f18() {
FuzzerInjectionPoint(19);
                    return this;
FuzzerInjectionPoint(20);
                }
FuzzerInjectionPoint(21);
                Object.defineProperty(a13, "toString", { configurable: true, get: f18 });
FuzzerInjectionPoint(22);
                return a13;
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
            f12(f12, this, v11, v11);
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        const v20 = new F8();
FuzzerInjectionPoint(27);
        return v20;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f5, set: f6 });
FuzzerInjectionPoint(30);
    this.a = a2;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
new F0(F0, F0, F0);