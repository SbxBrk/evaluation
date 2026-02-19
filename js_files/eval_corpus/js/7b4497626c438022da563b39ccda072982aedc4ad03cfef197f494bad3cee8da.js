
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array([9007199254740991,-7678,-345895,10,10000,121472700,3,-14755152,49746]);
FuzzerInjectionPoint(2);
new Uint32Array(v2);
FuzzerInjectionPoint(3);