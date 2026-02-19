
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.SyntaxError;
FuzzerInjectionPoint(2);
const v2 = t0();
FuzzerInjectionPoint(3);
const v4 = new Map();
FuzzerInjectionPoint(4);
v4.set(v2);
FuzzerInjectionPoint(5);
const v6 = { c: v4 };
FuzzerInjectionPoint(6);
d8.serializer.serialize(v6);
FuzzerInjectionPoint(7);