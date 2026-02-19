
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(2, { maxByteLength: 3693 });
FuzzerInjectionPoint(2);
const v6 = new Int16Array(v4);
FuzzerInjectionPoint(3);
v6.reverse();
FuzzerInjectionPoint(4);