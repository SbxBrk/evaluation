
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(constructor, "b", { configurable: true, set: constructor });
FuzzerInjectionPoint(2);
constructor.b = constructor;
FuzzerInjectionPoint(3);