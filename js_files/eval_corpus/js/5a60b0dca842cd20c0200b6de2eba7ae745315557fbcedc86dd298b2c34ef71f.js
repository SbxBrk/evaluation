
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    Number.isSafeInteger(a2, Number, ..."symbol");
FuzzerInjectionPoint(3);
    return a3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
const v7 = f1(f1, f1, f1);
FuzzerInjectionPoint(6);
f1(f1, "symbol", v7);
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(8);
f1(v7, f1, v7);
FuzzerInjectionPoint(9);