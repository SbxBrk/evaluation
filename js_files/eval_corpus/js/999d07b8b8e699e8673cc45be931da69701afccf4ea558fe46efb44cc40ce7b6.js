
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [64,-62911];
FuzzerInjectionPoint(2);
v0[3380192326] = v0;
FuzzerInjectionPoint(3);
try { BigInt64Array.from(v0); } catch (e) {}
FuzzerInjectionPoint(4);