
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [3030,3030,3030];
FuzzerInjectionPoint(2);
const v2 = { g: v1 };
FuzzerInjectionPoint(3);
v1[8] ||= 3030;
FuzzerInjectionPoint(4);
d8.serializer.serialize(v2);
FuzzerInjectionPoint(5);