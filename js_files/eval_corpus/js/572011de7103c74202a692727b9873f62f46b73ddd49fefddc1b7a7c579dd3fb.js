
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(2248, { maxByteLength: 2248 });
FuzzerInjectionPoint(2);
const v7 = new Float64Array(v5);
FuzzerInjectionPoint(3);
v7[102] = 9007199254740991;
FuzzerInjectionPoint(4);
new Uint16Array(v7);
FuzzerInjectionPoint(5);