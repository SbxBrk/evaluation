
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
with (11) {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4096,-65536,518643450];
FuzzerInjectionPoint(3);
    function F2(a4, a5) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    class C6 {

    }
FuzzerInjectionPoint(8);
    function f7(a8, a9) {
FuzzerInjectionPoint(9);
        const v12 = new Uint8ClampedArray();
FuzzerInjectionPoint(10);
        const v14 = new Float32Array(2);
FuzzerInjectionPoint(11);
        a8[16] = a8;
FuzzerInjectionPoint(12);
        const v27 = {

            ...v14,

            f: a8,

            [2](a16) {
FuzzerInjectionPoint(16);
            },

            set e(a18) {
FuzzerInjectionPoint(18);
                super[F2] = a8;
FuzzerInjectionPoint(19);
            },

            [2](a20, a21, a22) {
FuzzerInjectionPoint(21);
            },

            arguments: v1,

            [v12](a24, a25, a26) {
FuzzerInjectionPoint(24);
            },

        };
FuzzerInjectionPoint(26);
        return 11;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    const v28 = f7(C6);
FuzzerInjectionPoint(29);
    class C29 {

        constructor(a31, a32) {
FuzzerInjectionPoint(31);
            f7(this);
FuzzerInjectionPoint(32);
            %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(33);
            f7(this);
FuzzerInjectionPoint(34);
        }

    }
FuzzerInjectionPoint(36);
    new C29(v28, f7);
FuzzerInjectionPoint(37);
}