
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v2 = a1 >> a1;
FuzzerInjectionPoint(3);
    new BigInt64Array(v2, v2, a1);
FuzzerInjectionPoint(4);
    const v5 = a1 - a1;
FuzzerInjectionPoint(5);
    new Int8Array();
FuzzerInjectionPoint(6);
    Number.isNaN(v5);
FuzzerInjectionPoint(7);
    return BigInt64Array;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = f0();
FuzzerInjectionPoint(10);
f0();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(12);
f0(v10);
FuzzerInjectionPoint(13);