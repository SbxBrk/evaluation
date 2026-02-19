
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [[-2.209246721036764],Array];
FuzzerInjectionPoint(2);
v2[64] = v2;
FuzzerInjectionPoint(3);
try { JSON.stringify(v2); } catch (e) {}
FuzzerInjectionPoint(4);