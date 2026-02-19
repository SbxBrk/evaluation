
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v5 = {

        set e(a4) {
FuzzerInjectionPoint(4);
        },

    };
FuzzerInjectionPoint(6);
    const v6 = v5.d;
FuzzerInjectionPoint(7);
    return v6 << v6;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0(f0, f0), f0);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0();