
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float64Array([53896,2,16,536870887,2146392764,4294967297,-4294967295]);
FuzzerInjectionPoint(2);
new Int8Array(v2);
FuzzerInjectionPoint(3);