
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint16Array(3654);
FuzzerInjectionPoint(2);
const v4 = v3.join(BigInt64Array);
FuzzerInjectionPoint(3);
Symbol.isConcatSpreadable;
FuzzerInjectionPoint(4);
gc(v4);
FuzzerInjectionPoint(5);