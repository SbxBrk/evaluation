
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v4 = new Uint8ClampedArray();
FuzzerInjectionPoint(3);
    class C6 {

    }
FuzzerInjectionPoint(5);
    try { C6.apply(2, v4); } catch (e) {}
FuzzerInjectionPoint(6);
    const v10 = {

        p(a9) {
FuzzerInjectionPoint(8);
            return a1;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v4;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v11 = f0();
FuzzerInjectionPoint(14);
f0(v11, v11);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();