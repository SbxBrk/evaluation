
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ("g").constructor;
FuzzerInjectionPoint(2);
const v2 = new v1(v1, "g");
FuzzerInjectionPoint(3);
const v3 = { arguments: v2 };
FuzzerInjectionPoint(4);
const v5 = d8.serializer;
FuzzerInjectionPoint(5);
const t4 = v5.serialize;
FuzzerInjectionPoint(6);
v5.deserialize(t4(v3));
FuzzerInjectionPoint(7);