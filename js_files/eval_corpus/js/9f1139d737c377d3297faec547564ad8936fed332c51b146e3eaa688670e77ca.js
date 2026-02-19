
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Object.defineProperty(Date, "valueOf", { enumerable: true, value: 60 });
FuzzerInjectionPoint(2);
new Date(Date);
FuzzerInjectionPoint(3);