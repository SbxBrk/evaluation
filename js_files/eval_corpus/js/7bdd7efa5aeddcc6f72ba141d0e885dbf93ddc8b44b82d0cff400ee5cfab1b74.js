
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(6);
FuzzerInjectionPoint(2);
const v5 = new Int16Array(1024);
FuzzerInjectionPoint(3);
const v6 = { f: v2, ...v5 };
FuzzerInjectionPoint(4);
const v8 = d8.serializer;
FuzzerInjectionPoint(5);
const t4 = v8.serialize;
FuzzerInjectionPoint(6);
v8.deserialize(t4(v6));
FuzzerInjectionPoint(7);