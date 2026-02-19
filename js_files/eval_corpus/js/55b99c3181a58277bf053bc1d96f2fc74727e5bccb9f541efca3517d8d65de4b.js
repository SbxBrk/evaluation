
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -4612;
FuzzerInjectionPoint(2);
let v2 = { f: "9223372036854775807" };
FuzzerInjectionPoint(3);
({"f":v0,...v2} = v2);
FuzzerInjectionPoint(4);
JSON.stringify([v0]);
FuzzerInjectionPoint(5);