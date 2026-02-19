
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new ArrayBuffer(10, { maxByteLength: 779 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v6);
FuzzerInjectionPoint(3);
v7.includes(0.32114348040678065);
FuzzerInjectionPoint(4);