
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    return typeof a2 === "string";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v7 = f0();
FuzzerInjectionPoint(5);
f0(f0, v7, v7);
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);