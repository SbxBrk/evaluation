
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.createExternalizableString;
FuzzerInjectionPoint(2);
try { new v1(this); } catch (e) {}
FuzzerInjectionPoint(3);