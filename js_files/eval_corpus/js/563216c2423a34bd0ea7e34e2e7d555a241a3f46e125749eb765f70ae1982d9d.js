
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3) {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f2(f0);
FuzzerInjectionPoint(6);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(7);
    return a1;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f0(f0());
FuzzerInjectionPoint(10);
f0(f0);
FuzzerInjectionPoint(11);
new Uint8Array(268435439);
FuzzerInjectionPoint(12);