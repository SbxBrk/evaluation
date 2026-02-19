
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = d8.serializer;
FuzzerInjectionPoint(2);
const t1 = (-851806.9948910393).constructor;
FuzzerInjectionPoint(3);
const v4 = new t1(v2);
FuzzerInjectionPoint(4);
v2.serialize(v4);
FuzzerInjectionPoint(5);