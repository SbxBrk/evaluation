
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array([9,-14,536870889,-9223372036854775807,9007199254740990,45331]);
FuzzerInjectionPoint(2);
new Int8Array(v2);
FuzzerInjectionPoint(3);