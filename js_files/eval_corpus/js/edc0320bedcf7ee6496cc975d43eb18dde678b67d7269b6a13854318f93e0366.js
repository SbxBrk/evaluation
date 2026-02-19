
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return Number.isSafeInteger(BigInt64Array);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = f0();
FuzzerInjectionPoint(5);
f0();
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(7);
f0(v5);
FuzzerInjectionPoint(8);