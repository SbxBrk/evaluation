
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function* f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    const t1 = a3.constructor;
FuzzerInjectionPoint(3);
    const t2 = t1();
FuzzerInjectionPoint(4);
    return t2(a4, a3, 8.862371043647107e+307);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v9 = f1(8.862371043647107e+307, f1);
FuzzerInjectionPoint(7);
const v10 = v9.toArray(8.862371043647107e+307);
FuzzerInjectionPoint(8);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(9);
f1(v9, v10, 8.862371043647107e+307, f1);
FuzzerInjectionPoint(10);