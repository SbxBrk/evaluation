
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = BigUint64Array >>> BigUint64Array;
FuzzerInjectionPoint(3);
    Math.tan(a3);
FuzzerInjectionPoint(4);
    return Math.atan2(9007199254740991, v5);
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v10 = f1();
FuzzerInjectionPoint(7);
f1(v10, v10);
FuzzerInjectionPoint(8);