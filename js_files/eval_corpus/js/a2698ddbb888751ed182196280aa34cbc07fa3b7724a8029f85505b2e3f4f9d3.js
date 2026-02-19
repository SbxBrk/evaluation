
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    return typeof "jpf" === "undefined";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v6 = f1(f1);
FuzzerInjectionPoint(5);
f1(v6);
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
f1(v6);
FuzzerInjectionPoint(8);