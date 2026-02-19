
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array();
FuzzerInjectionPoint(2);
const v4 = new BigUint64Array();
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    const v7 = v4.length;
FuzzerInjectionPoint(5);
    v2.copyWithin(-50997, 3354, v7);
FuzzerInjectionPoint(6);
    [v7];
FuzzerInjectionPoint(7);
    return 3354;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f6();
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(12);
f6();
FuzzerInjectionPoint(13);