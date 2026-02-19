
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f5() {
FuzzerInjectionPoint(2);
    function f6(a7) {
FuzzerInjectionPoint(3);
        const v11 = {

            __proto__: Uint16Array,

            [Uint32Array]: -1000000000.0,

            f: a7,

            b: Uint8Array,

            e: WeakSet,

            get f() {
FuzzerInjectionPoint(10);
                return Uint8Array;
FuzzerInjectionPoint(11);
            },

            set b(a10) {
FuzzerInjectionPoint(13);
            },

        };
FuzzerInjectionPoint(15);
        return v11;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    f6();
FuzzerInjectionPoint(18);
    return -1000000000.0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f5();
FuzzerInjectionPoint(21);
f5();
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(23);
f5();