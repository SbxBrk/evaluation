
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000.0,-659259.3869323025,-Infinity,485.71962641188793,245.62062046163464];
FuzzerInjectionPoint(2);
v0[1] = v0;
FuzzerInjectionPoint(3);
try { JSON.stringify(v0); } catch (e) {}
FuzzerInjectionPoint(4);