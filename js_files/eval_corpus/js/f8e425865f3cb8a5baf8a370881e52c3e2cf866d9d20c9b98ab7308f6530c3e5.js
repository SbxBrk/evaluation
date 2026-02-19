
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = {};
FuzzerInjectionPoint(2);
v2.c = -55355;
FuzzerInjectionPoint(3);
v2.c = v2;
FuzzerInjectionPoint(4);
Object.defineProperty(v2, "b", { enumerable: true, value: "1774685342" });
FuzzerInjectionPoint(5);
const v3 = { ...v2 };
FuzzerInjectionPoint(6);