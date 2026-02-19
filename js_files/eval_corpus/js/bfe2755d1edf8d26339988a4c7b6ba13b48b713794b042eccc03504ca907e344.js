
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const v2 = v1.NumberFormat;
FuzzerInjectionPoint(3);
const v3 = v2(v2, v2);
FuzzerInjectionPoint(4);
let v4;
FuzzerInjectionPoint(5);
try { v4 = v3.formatRange(v1, v1); } catch (e) {}
FuzzerInjectionPoint(6);
const v5 = v1.v8BreakIterator();
FuzzerInjectionPoint(7);
v5.adoptText(v1, v4);
FuzzerInjectionPoint(8);
const t6 = v5.first;
FuzzerInjectionPoint(9);
t6();
FuzzerInjectionPoint(10);