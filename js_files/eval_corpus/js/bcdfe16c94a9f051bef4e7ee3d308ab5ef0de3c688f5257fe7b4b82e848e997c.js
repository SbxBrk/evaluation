
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = d8.serializer;
FuzzerInjectionPoint(2);
const v2 = v1.serialize;
FuzzerInjectionPoint(3);
const v3 = v2();
FuzzerInjectionPoint(4);
v3.transfer(d8, d8, v1, d8, v2);
FuzzerInjectionPoint(5);
try { v1.deserialize(v3); } catch (e) {}
FuzzerInjectionPoint(6);