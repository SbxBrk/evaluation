
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1(a2) {
FuzzerInjectionPoint(3);
        const v4 = [[2.2250738585072014e-308,-Infinity,9.422001604371111e+307,0.07590812452980578,-4.0]];
FuzzerInjectionPoint(4);
        const v5 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

            0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

            0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

            0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

            0x01, 0x00,

        ])));
FuzzerInjectionPoint(10);
        function F6(a8, a9, a10) {
FuzzerInjectionPoint(11);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        new F6();
FuzzerInjectionPoint(14);
        function f12() {
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        new WeakSet(v4);
FuzzerInjectionPoint(17);
        const v18 = new Float64Array();
FuzzerInjectionPoint(18);
        const v21 = 536870889n + 536870889n;
FuzzerInjectionPoint(19);
        const v22 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(20);
        class C23 {

        }
FuzzerInjectionPoint(22);
        v22.toSpliced(a2, 257, f1, f0);
FuzzerInjectionPoint(23);
        function F25(a27, a28, a29) {
FuzzerInjectionPoint(24);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(25);
            a29(Uint32Array, v21, 257, a29, v18);
FuzzerInjectionPoint(26);
        }
FuzzerInjectionPoint(27);
        const v31 = new Uint32Array(3127);
FuzzerInjectionPoint(28);
        function f33() {
FuzzerInjectionPoint(29);
            return v31;
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
        [f12,f33,...BigInt64Array] = f33();
FuzzerInjectionPoint(32);
        const v37 = {

            set b(a36) {
FuzzerInjectionPoint(34);
            },

        };
FuzzerInjectionPoint(36);
        return f1;
FuzzerInjectionPoint(37);
    }
FuzzerInjectionPoint(38);
    f1(f1);
FuzzerInjectionPoint(39);
    return f0;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f0();
FuzzerInjectionPoint(42);
f0();
FuzzerInjectionPoint(43);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(44);
f0();