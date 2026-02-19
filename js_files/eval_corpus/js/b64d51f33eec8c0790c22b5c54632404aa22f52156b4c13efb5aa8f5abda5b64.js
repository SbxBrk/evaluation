
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(2);
const v4 = new v3();
FuzzerInjectionPoint(3);
let v5;
FuzzerInjectionPoint(4);
try { v5 = v4.formatToParts(4294967296, v3); } catch (e) {}
FuzzerInjectionPoint(5);
v4.resolvedOptions(v5, v4, v4);
FuzzerInjectionPoint(6);