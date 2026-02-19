
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = constructor.toString;
FuzzerInjectionPoint(2);
let v3;
FuzzerInjectionPoint(3);
try { v3 = v2(v2); } catch (e) {}
FuzzerInjectionPoint(4);
const v5 = constructor().Intl;
FuzzerInjectionPoint(5);
const t4 = v5.DateTimeFormat;
FuzzerInjectionPoint(6);
const v7 = t4();
FuzzerInjectionPoint(7);
try { v7.formatRange(1, v3); } catch (e) {}
FuzzerInjectionPoint(8);
const t7 = v5.ListFormat;
FuzzerInjectionPoint(9);
const v10 = new t7();
FuzzerInjectionPoint(10);
v10.resolvedOptions();
FuzzerInjectionPoint(11);