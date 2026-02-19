
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = a2 ?? a2;
FuzzerInjectionPoint(3);
    v4 ?? (v4 ?? v4);
FuzzerInjectionPoint(4);
    const v10 = {

        [a1](a8, a9) {
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return v10;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f0(f0, f0, f0);
FuzzerInjectionPoint(11);
f0();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
f0();