
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v8 = {

        m(a5, a6) {
FuzzerInjectionPoint(4);
            try { a5.m(a2, a6, a5, a6, a1); } catch (e) {}
FuzzerInjectionPoint(5);
            return a1;
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    v8.m(v8);
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v10 = f0(f0, f0, f0);
FuzzerInjectionPoint(12);
f0(v10, v10, v10);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(14);
f0(v10, f0, v10);