
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [BigInt64Array,BigInt64Array];
FuzzerInjectionPoint(2);
const v2 = new BigInt64Array();
FuzzerInjectionPoint(3);
v1.length = v2.toString();
FuzzerInjectionPoint(4);