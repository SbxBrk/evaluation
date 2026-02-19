
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = ("pop").__proto__;
FuzzerInjectionPoint(2);
t0[4294967296] = "pop";
FuzzerInjectionPoint(3);
("4294967296")["4294967296"];
FuzzerInjectionPoint(4);
new BigInt64Array(638781084);
FuzzerInjectionPoint(5);