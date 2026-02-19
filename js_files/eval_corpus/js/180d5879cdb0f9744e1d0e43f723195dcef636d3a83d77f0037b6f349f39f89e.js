
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = this.SyntaxError;
FuzzerInjectionPoint(2);
const v3 = v2(v2, 4096, v2, 4096, this);
FuzzerInjectionPoint(3);
v3.cause = 4096;
FuzzerInjectionPoint(4);
const v5 = new Map();
FuzzerInjectionPoint(5);
v5.set(v3);
FuzzerInjectionPoint(6);
const v7 = { c: v5 };
FuzzerInjectionPoint(7);
d8.serializer.serialize(v7);
FuzzerInjectionPoint(8);