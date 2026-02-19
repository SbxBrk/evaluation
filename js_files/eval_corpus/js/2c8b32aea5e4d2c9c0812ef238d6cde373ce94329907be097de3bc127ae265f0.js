
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = 151;
FuzzerInjectionPoint(3);
    const v3 = v2++;
FuzzerInjectionPoint(4);
    const v4 = v3 << v3;
FuzzerInjectionPoint(5);
    new BigInt64Array();
FuzzerInjectionPoint(6);
    let v7 = 4294967297;
FuzzerInjectionPoint(7);
    --v7;
FuzzerInjectionPoint(8);
    Math.cos(v4);
FuzzerInjectionPoint(9);
    Math.floor(v7);
FuzzerInjectionPoint(10);
    return BigInt64Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);