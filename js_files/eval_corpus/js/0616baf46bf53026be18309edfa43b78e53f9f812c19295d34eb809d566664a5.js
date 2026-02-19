
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const t1 = 13;
FuzzerInjectionPoint(3);
    t1.b = 4.0 >> (16362 & a2);
FuzzerInjectionPoint(4);
    return 13;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f1();
FuzzerInjectionPoint(7);
const v10 = f1();
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v10, f1, v9);
FuzzerInjectionPoint(10);