
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1073741824;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v2 = { maxByteLength: v0 };
FuzzerInjectionPoint(4);
const v4 = d8.serializer;
FuzzerInjectionPoint(5);
const t4 = v4.serialize;
FuzzerInjectionPoint(6);
v4.deserialize(t4(v2));
FuzzerInjectionPoint(7);