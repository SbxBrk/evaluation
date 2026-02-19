
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = {};
FuzzerInjectionPoint(2);
v3.NEGATIVE_INFINITY = Float32Array;
FuzzerInjectionPoint(3);
v3.NEGATIVE_INFINITY = 4;
FuzzerInjectionPoint(4);
Object.defineProperty(v3, "b", { enumerable: true, value: "1774685342" });
FuzzerInjectionPoint(5);
const v4 = { ...v3 };
FuzzerInjectionPoint(6);