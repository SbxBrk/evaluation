
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    a3 >>> a3;
FuzzerInjectionPoint(3);
    return Uint8Array;
FuzzerInjectionPoint(4);
    const v6 = gc();
FuzzerInjectionPoint(5);
    const v11 = {

        valueOf(a8, a9) {
FuzzerInjectionPoint(7);
            const t0 = /[^123]+/muds;
FuzzerInjectionPoint(8);
            t0[5] ^= v6;
FuzzerInjectionPoint(9);
            return Uint8Array;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return gc;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f2(Math);
FuzzerInjectionPoint(15);
const v13 = f2(Math);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2(v13);