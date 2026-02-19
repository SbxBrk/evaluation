
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [1000000000.0];
FuzzerInjectionPoint(2);
const v2 = (5).__proto__;
FuzzerInjectionPoint(3);
const v3 = [4096,268435441,413506838,-256,19440,5];
FuzzerInjectionPoint(4);
try { new v2(...v3, ...v1); } catch (e) {}
FuzzerInjectionPoint(5);