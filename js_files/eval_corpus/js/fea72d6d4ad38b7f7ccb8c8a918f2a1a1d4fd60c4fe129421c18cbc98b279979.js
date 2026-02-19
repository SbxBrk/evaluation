
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(3916);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = v2[185];
FuzzerInjectionPoint(4);
    const v8 = v7 ^ v7;
FuzzerInjectionPoint(5);
    const v9 = v8 & v8;
FuzzerInjectionPoint(6);
    ~v7;
FuzzerInjectionPoint(7);
    a6 ?? v9;
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v12 = f3();
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(13);
f3(BigUint64Array, BigUint64Array, v12);
FuzzerInjectionPoint(14);