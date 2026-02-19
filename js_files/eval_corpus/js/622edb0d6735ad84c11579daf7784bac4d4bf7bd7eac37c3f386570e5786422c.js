
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
Object.defineProperty(v1, "b", { enumerable: true, value: "1774685342" });
FuzzerInjectionPoint(3);
const v2 = { ...v1 };
FuzzerInjectionPoint(4);