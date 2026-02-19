
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    return Math.atan2(9007199254740991, BigUint64Array >>> BigUint64Array);
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v9 = f1(f1, BigUint64Array, f1);
FuzzerInjectionPoint(5);
f1(v9, v9, f1);
FuzzerInjectionPoint(6);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(7);
f1(f1, v9, v9);
FuzzerInjectionPoint(8);