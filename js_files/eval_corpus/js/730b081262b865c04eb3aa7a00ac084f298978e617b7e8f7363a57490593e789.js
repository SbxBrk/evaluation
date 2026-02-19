
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-3.0];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v7 = v0 + -1000000000000.0;
FuzzerInjectionPoint(4);
    (-5371) ** v7;
FuzzerInjectionPoint(5);
    return v7;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f1(f1, f1, f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);