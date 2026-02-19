
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
const v4 = new Map();
FuzzerInjectionPoint(3);
v4.set(v2);
FuzzerInjectionPoint(4);
const v6 = { f: v4 };
FuzzerInjectionPoint(5);
const v8 = d8.serializer;
FuzzerInjectionPoint(6);
const t5 = v8.serialize;
FuzzerInjectionPoint(7);
v8.deserialize(t5(v6));
FuzzerInjectionPoint(8);