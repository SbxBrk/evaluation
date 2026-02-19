
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f19(a20) {
FuzzerInjectionPoint(2);
    function f21(a22, a23) {
FuzzerInjectionPoint(3);
        BigUint64Array[arguments] &= -1e-15;
FuzzerInjectionPoint(4);
        return a23;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return f21.call(a20);
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f19(f19());
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f19);
FuzzerInjectionPoint(10);
f19(64934);
FuzzerInjectionPoint(11);