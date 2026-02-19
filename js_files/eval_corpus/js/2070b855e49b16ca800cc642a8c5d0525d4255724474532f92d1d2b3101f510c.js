
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1732608307;
FuzzerInjectionPoint(2);
function f1(a2) {
FuzzerInjectionPoint(3);
    f = v0++;
FuzzerInjectionPoint(4);
    return !f;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
const v7 = f1();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v7);
FuzzerInjectionPoint(10);