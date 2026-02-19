
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Float32Array([1000000000000.0,343119.23651458696,-8.644230349916695e+307,0.5502496326057038]);
FuzzerInjectionPoint(2);
v2.toSorted();
FuzzerInjectionPoint(3);