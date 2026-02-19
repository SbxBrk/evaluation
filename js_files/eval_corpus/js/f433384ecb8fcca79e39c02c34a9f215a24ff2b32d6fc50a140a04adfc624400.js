
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const t1 = a2.constructor;
FuzzerInjectionPoint(3);
    const v6 = new t1(f1);
FuzzerInjectionPoint(4);
    v6.__defineGetter__;
FuzzerInjectionPoint(5);
    return a4;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const t6 = f1(f1, f1, f1);
FuzzerInjectionPoint(8);
t6("symbol");
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(10);
f1(f1);
FuzzerInjectionPoint(11);