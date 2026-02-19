
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = BigUint64Array >>> BigUint64Array;
FuzzerInjectionPoint(3);
    const v8 = Math.min(1542698282, v6);
FuzzerInjectionPoint(4);
    v8 ^ v8;
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f2(1542698282, BigUint64Array, BigUint64Array);
FuzzerInjectionPoint(8);
f2();
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);