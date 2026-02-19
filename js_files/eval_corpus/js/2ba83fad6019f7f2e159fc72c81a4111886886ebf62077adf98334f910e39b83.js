
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [11,-46062,11,8402];
FuzzerInjectionPoint(2);
const v5 = new ArrayBuffer(128, { maxByteLength: 65537 });
FuzzerInjectionPoint(3);
const v7 = new Float64Array(v5);
FuzzerInjectionPoint(4);
v7.set(v1);
FuzzerInjectionPoint(5);