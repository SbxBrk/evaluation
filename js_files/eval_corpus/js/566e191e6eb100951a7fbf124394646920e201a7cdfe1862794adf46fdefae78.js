
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return typeof Uint16Array === "string";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f1(Uint16Array, Uint16Array, f1);
FuzzerInjectionPoint(5);
const v9 = f1();
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
f1(v9, v9, Uint16Array);
FuzzerInjectionPoint(8);