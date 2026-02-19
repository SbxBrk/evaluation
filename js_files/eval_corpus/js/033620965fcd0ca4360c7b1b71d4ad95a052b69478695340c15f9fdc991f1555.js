
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(2);
const v4 = { get: Array };
FuzzerInjectionPoint(3);
const v6 = new Proxy(v3, v4);
FuzzerInjectionPoint(4);
try { new v6(v4, v4, v6, v6); } catch (e) {}
FuzzerInjectionPoint(5);