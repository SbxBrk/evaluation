
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = { 4147777986: -88.59735415407783, c: 1000.0, execution: "eiUv" };
FuzzerInjectionPoint(2);
const v5 = d8.serializer;
FuzzerInjectionPoint(3);
const t2 = v5.serialize;
FuzzerInjectionPoint(4);
v5.deserialize(t2(v3));
FuzzerInjectionPoint(5);