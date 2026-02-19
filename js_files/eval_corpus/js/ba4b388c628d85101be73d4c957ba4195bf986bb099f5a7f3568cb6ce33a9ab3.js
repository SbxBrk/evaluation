
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [1e-15,832834.6262993959,Infinity];
FuzzerInjectionPoint(2);
v0.reverse();
FuzzerInjectionPoint(3);
const v2 = v0.toLocaleString();
FuzzerInjectionPoint(4);
try { JSON.rawJSON(v2); } catch (e) {}
FuzzerInjectionPoint(5);