
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = {};
FuzzerInjectionPoint(3);
    function F4(a6, a7, a8) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v9 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

        0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

        0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

        0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

        0x01, 0x00,

    ])));
FuzzerInjectionPoint(12);
    function f10() {
FuzzerInjectionPoint(13);
        function f12() {
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        function f14() {
FuzzerInjectionPoint(16);
            let v15 = f12 instanceof BigUint64Array;
FuzzerInjectionPoint(17);
            v15 **= v15;
FuzzerInjectionPoint(18);
            const v18 = {

                b: v15,

                ["X5Y"](a17) {
FuzzerInjectionPoint(21);
                },

            };
FuzzerInjectionPoint(23);
            const v19 = {};
FuzzerInjectionPoint(24);
            v19.b = v15;
FuzzerInjectionPoint(25);
            return v19;
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        f14();
FuzzerInjectionPoint(28);
        return f0;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
    const v21 = f10();
FuzzerInjectionPoint(31);
    function f24(a25, a26) {
FuzzerInjectionPoint(32);
        return v21;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    function f27() {
FuzzerInjectionPoint(35);
    }
FuzzerInjectionPoint(36);
    Object.defineProperty(f27, "toString", { writable: true, configurable: true, enumerable: true, value: f24 });
FuzzerInjectionPoint(37);
    function f28() {
FuzzerInjectionPoint(38);
        return a2;
FuzzerInjectionPoint(39);
    }
FuzzerInjectionPoint(40);
    f28();
FuzzerInjectionPoint(41);
    arguments[Symbol] = v9;
FuzzerInjectionPoint(42);
    new F4(v3);
FuzzerInjectionPoint(43);
    return v3;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f0(f0, f0);
FuzzerInjectionPoint(46);
f0();
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(48);
f0();