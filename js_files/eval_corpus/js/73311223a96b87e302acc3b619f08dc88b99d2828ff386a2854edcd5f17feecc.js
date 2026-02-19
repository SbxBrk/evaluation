
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [16,-2,-33517,-11,-268435456,5,-11,127,-5,15387];
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    1 in v0;
FuzzerInjectionPoint(4);
    return a2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = f1(f1());
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(v6);
FuzzerInjectionPoint(9);