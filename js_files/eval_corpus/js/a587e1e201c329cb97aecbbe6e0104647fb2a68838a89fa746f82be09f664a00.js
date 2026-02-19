
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakSet();
FuzzerInjectionPoint(2);
const v2 = { __proto__: v1, ...v1 };
FuzzerInjectionPoint(3);
const v4 = ("-5").anchor(v2, v1, v2);
FuzzerInjectionPoint(4);
v4.codePointAt();
FuzzerInjectionPoint(5);
v4.toLocaleLowerCase();
FuzzerInjectionPoint(6);