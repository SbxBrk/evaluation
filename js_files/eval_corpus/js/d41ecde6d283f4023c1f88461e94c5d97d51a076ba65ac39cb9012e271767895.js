
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    let v2 = -65537;
FuzzerInjectionPoint(3);
    while (v2 <= 4) {
FuzzerInjectionPoint(4);
        v2++;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return v2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f0(f0());
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(10);
f0(f0);
FuzzerInjectionPoint(11);