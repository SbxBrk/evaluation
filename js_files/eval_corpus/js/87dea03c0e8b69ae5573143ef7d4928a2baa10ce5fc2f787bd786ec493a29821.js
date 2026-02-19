
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = 82 >>> BigUint64Array;
FuzzerInjectionPoint(3);
    let v8 = 9007199254740991;
FuzzerInjectionPoint(4);
    const v9 = v8++;
FuzzerInjectionPoint(5);
    const v10 = Math.min(v8, v6);
FuzzerInjectionPoint(6);
    v10 >>> v10;
FuzzerInjectionPoint(7);
    return v9;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2(f2, BigUint64Array, f2);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(12);
f2();
FuzzerInjectionPoint(13);