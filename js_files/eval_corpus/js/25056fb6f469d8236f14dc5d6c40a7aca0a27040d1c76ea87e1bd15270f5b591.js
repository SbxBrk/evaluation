
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = Math.min(a1, a1);
FuzzerInjectionPoint(3);
    class C4 {

    }
FuzzerInjectionPoint(5);
    return v3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0(f0());
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(9);
f0(f0);