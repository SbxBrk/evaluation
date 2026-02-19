
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Int16Array(64);
FuzzerInjectionPoint(2);
new Float64Array(v3);
FuzzerInjectionPoint(3);
const v7 = new Int8Array();
FuzzerInjectionPoint(4);
v7.copyWithin(Int8Array, -1.7976931348623157e+308);
FuzzerInjectionPoint(5);