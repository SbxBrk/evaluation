
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = 5.0 <= 5.0;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v6 = { [v1]: v1 };
FuzzerInjectionPoint(4);
    return a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(9);
f2(f2, v1, v1);
FuzzerInjectionPoint(10);