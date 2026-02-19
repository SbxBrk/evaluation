
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = gc({ type: "BNWZi" });
FuzzerInjectionPoint(2);
const v5 = new BigInt64Array(v3, v3);
FuzzerInjectionPoint(3);
const v6 = { ...v5 };
FuzzerInjectionPoint(4);