
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new BigInt64Array();
FuzzerInjectionPoint(2);
const v4 = new Int8Array(1628);
FuzzerInjectionPoint(3);
v1["includes"](1628, ...v4, undefined);
FuzzerInjectionPoint(4);