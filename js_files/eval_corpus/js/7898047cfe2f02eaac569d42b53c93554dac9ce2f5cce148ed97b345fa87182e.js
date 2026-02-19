
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(2);
const v3 = new Proxy(v0, {});
FuzzerInjectionPoint(3);
v3.pop(v3);
FuzzerInjectionPoint(4);
({}).constructor.freeze(v0);
FuzzerInjectionPoint(5);
const v8 = { iterator: v0 };
FuzzerInjectionPoint(6);
d8.serializer.serialize(v8);
FuzzerInjectionPoint(7);