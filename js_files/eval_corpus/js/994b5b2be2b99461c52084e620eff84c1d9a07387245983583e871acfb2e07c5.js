
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = {};
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v5 = v0.constructor;
FuzzerInjectionPoint(4);
    const v6 = new v5(v5);
FuzzerInjectionPoint(5);
    v6.values(f1);
FuzzerInjectionPoint(6);
    return a3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f1();
FuzzerInjectionPoint(9);
f1();
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);