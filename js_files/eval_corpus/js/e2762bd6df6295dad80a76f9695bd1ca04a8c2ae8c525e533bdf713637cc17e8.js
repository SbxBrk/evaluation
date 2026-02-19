
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [[-65535,-65536,15,-4096,-9223372036854775808,1073741823,-39861,8,-50702,39914]];
FuzzerInjectionPoint(2);
try { new BigInt64Array(v1); } catch (e) {}
FuzzerInjectionPoint(3);