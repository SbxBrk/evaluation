
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint16Array(Uint16Array, Uint16Array);
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    v1[Symbol.toStringTag];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2(v1);
FuzzerInjectionPoint(6);
f2();
FuzzerInjectionPoint(7);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(8);
f2(Uint16Array);
FuzzerInjectionPoint(9);