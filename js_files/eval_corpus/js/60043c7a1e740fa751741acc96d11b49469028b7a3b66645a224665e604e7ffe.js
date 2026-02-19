
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    return typeof Uint16Array > "1n";
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v8 = f2(Uint16Array, "1n", f2);
FuzzerInjectionPoint(5);
f2(Uint16Array, v8, "1n");
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(7);
f2(f2, v8, "1n");
FuzzerInjectionPoint(8);