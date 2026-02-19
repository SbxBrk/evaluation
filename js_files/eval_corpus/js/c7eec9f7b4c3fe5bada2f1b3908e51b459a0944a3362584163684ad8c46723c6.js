
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.209246721036764];
FuzzerInjectionPoint(2);
v0[0] = v0;
FuzzerInjectionPoint(3);
const v1 = [v0];
FuzzerInjectionPoint(4);
try { JSON.stringify(v1); } catch (e) {}
FuzzerInjectionPoint(5);