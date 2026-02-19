
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = this.TypeError;
FuzzerInjectionPoint(2);
const v2 = t0();
FuzzerInjectionPoint(3);
v2.message = v2;
FuzzerInjectionPoint(4);
const v3 = this.console;
FuzzerInjectionPoint(5);
try { v3.log(v2); } catch (e) {}
FuzzerInjectionPoint(6);