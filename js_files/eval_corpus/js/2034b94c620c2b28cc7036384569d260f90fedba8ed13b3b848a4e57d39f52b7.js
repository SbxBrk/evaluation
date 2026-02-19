
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { 10000: "b", a: 389533262 };
FuzzerInjectionPoint(2);
const v4 = d8.serializer;
FuzzerInjectionPoint(3);
const t2 = v4.serialize;
FuzzerInjectionPoint(4);
v4.deserialize(t2(v2));
FuzzerInjectionPoint(5);