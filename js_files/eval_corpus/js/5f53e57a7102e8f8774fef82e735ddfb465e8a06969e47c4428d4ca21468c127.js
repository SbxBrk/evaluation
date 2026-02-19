
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigInt64Array();
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return BigInt64Array;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f3.apply(Math, v2);
FuzzerInjectionPoint(6);