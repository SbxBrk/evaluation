
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    Uint32Array >>> Math.min(9007199254740991, 82 >>> a3);
FuzzerInjectionPoint(3);
    return Math;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f2(f2, f2, f2());
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(7);
f2();
FuzzerInjectionPoint(8);