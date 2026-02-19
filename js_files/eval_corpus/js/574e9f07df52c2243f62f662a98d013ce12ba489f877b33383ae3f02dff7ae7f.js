
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array.numeric = 129;
FuzzerInjectionPoint(2);
const v6 = ("undefined").constructor.fromCharCode(undefined);
FuzzerInjectionPoint(3);
v6.concat(60520, v6).localeCompare(60520, Uint8Array, Uint8Array);
FuzzerInjectionPoint(4);