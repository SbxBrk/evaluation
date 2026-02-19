
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Map();
FuzzerInjectionPoint(2);
v2.set(3137, Promise.prototype);
FuzzerInjectionPoint(3);
const v6 = { c: v2 };
FuzzerInjectionPoint(4);
d8.serializer.serialize(v6);
FuzzerInjectionPoint(5);