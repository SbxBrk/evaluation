
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /a$ZC[C]/ugi;
FuzzerInjectionPoint(2);
const v3 = this.Intl;
FuzzerInjectionPoint(3);
const v4 = v3.RelativeTimeFormat;
FuzzerInjectionPoint(4);
const v5 = new v4(v3, v4);
FuzzerInjectionPoint(5);
try { v5.format(Int32Array, v1); } catch (e) {}
FuzzerInjectionPoint(6);