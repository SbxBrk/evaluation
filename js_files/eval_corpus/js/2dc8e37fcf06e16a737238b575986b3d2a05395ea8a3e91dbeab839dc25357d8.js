
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("toPrimitive").__proto__;
FuzzerInjectionPoint(2);
const v3 = new ArrayBuffer();
FuzzerInjectionPoint(3);
new DataView(v3);
FuzzerInjectionPoint(4);