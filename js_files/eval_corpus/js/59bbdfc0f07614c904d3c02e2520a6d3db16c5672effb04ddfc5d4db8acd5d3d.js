
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1073741823,-536870912,9,7,257,268435441,9];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v3 = Math.cos(v0);
FuzzerInjectionPoint(4);
    return v3 % v3;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
f1();
FuzzerInjectionPoint(7);
f1();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);