
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    constructor().escape().codePointAt(-60876);
FuzzerInjectionPoint(3);
    return a2;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v9 = f1(f1, f1, -60876);
FuzzerInjectionPoint(6);
f1(-60876, v9, v9);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);