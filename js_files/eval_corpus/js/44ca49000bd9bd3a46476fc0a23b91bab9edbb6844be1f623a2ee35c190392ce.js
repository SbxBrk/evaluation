
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2, a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f5() {
FuzzerInjectionPoint(4);
        return f5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    function f6(a7) {
FuzzerInjectionPoint(7);
        function F8() {
FuzzerInjectionPoint(8);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
            try {
FuzzerInjectionPoint(10);
                const v10 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

                    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

                    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

                    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

                    0x01, 0x00,

                ])));
FuzzerInjectionPoint(16);
                const v11 = v10.exports;
FuzzerInjectionPoint(17);
                function f12(a13, a14, a15, a16) {
FuzzerInjectionPoint(18);
                    a13 + a16;
FuzzerInjectionPoint(19);
                    return this;
FuzzerInjectionPoint(20);
                }
FuzzerInjectionPoint(21);
                f12(f12, this, v11, v11);
FuzzerInjectionPoint(22);
            } catch(e19) {
FuzzerInjectionPoint(23);
                e19.stack;
FuzzerInjectionPoint(24);
            }
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        new F8();
FuzzerInjectionPoint(27);
        return a7;
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
    Object.defineProperty(this, "a", { configurable: true, enumerable: true, get: f5, set: f6 });
FuzzerInjectionPoint(30);
    this.a = a2;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v22 = new F0(F0, F0, F0);
FuzzerInjectionPoint(33);
const t36 = v22.constructor;
FuzzerInjectionPoint(34);
new t36();