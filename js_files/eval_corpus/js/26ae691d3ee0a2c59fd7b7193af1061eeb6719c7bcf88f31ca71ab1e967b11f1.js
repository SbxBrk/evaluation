
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-32271,-3253,-52685,0,128,-11,57871,536870888];
FuzzerInjectionPoint(2);
const t0 = constructor().Intl.ListFormat;
FuzzerInjectionPoint(3);
const v5 = new t0();
FuzzerInjectionPoint(4);
try { v5.format(v0); } catch (e) {}
FuzzerInjectionPoint(5);
const t4 = v5.constructor;
FuzzerInjectionPoint(6);
const v8 = new t4();
FuzzerInjectionPoint(7);
v8.resolvedOptions();
FuzzerInjectionPoint(8);