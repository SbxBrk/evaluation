
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new BigInt64Array(f0, BigInt64Array, BigInt64Array);
FuzzerInjectionPoint(5);
v2.toString = f0;
FuzzerInjectionPoint(6);
delete v2.toString;
FuzzerInjectionPoint(7);