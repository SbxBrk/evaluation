
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([1e-15,832834.6262993959,Infinity]).toLocaleString();
FuzzerInjectionPoint(2);
try { JSON.rawJSON(v1); } catch (e) {}
FuzzerInjectionPoint(3);