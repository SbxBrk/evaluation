
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(5);
    const v6 = BigUint64Array >>> f0;
FuzzerInjectionPoint(6);
    const v8 = Math.min(v6, v6);
FuzzerInjectionPoint(7);
    v8 ^ v8;
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2(f2, f0, BigUint64Array);
FuzzerInjectionPoint(11);
f2();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2(f0, f0, f2);
FuzzerInjectionPoint(14);