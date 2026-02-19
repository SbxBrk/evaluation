
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v3 = new BigUint64Array(3916);
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    const v8 = v3[185];
FuzzerInjectionPoint(5);
    const v9 = {};
FuzzerInjectionPoint(6);
    v9.c = v8;
FuzzerInjectionPoint(7);
    v9.f = v0;
FuzzerInjectionPoint(8);
    return a7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v10 = f4(v0, v0, v3);
FuzzerInjectionPoint(11);
const v11 = f4(v10, v10, BigUint64Array);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
f4(f4, v11, v10);
FuzzerInjectionPoint(14);