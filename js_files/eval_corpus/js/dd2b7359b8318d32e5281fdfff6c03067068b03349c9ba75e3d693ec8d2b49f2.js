
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const t1 = v1.DurationFormat;
FuzzerInjectionPoint(3);
const v3 = new t1();
FuzzerInjectionPoint(4);
const v4 = v3.format;
FuzzerInjectionPoint(5);
try { v4(v1); } catch (e) {}
FuzzerInjectionPoint(6);