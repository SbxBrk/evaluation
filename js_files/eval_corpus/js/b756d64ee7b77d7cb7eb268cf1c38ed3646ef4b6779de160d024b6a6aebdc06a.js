
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-0.6126293775958462,-6.208629064463134,-852.291217614934,3.0,1.8979290281368417,2.220446049250313e-16,0.9745407265427479];
FuzzerInjectionPoint(2);
const v4 = constructor().Intl;
FuzzerInjectionPoint(3);
v4.type = v0;
FuzzerInjectionPoint(4);
const v5 = v4.DisplayNames;
FuzzerInjectionPoint(5);
try { new v5(-1n, v4); } catch (e) {}
FuzzerInjectionPoint(6);