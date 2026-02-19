
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = this.Intl;
FuzzerInjectionPoint(2);
const v2 = v1.NumberFormat;
FuzzerInjectionPoint(3);
const v5 = new Proxy(v2, { get: v1 });
FuzzerInjectionPoint(4);
try { new v5(v1, v5, v2, v5); } catch (e) {}
FuzzerInjectionPoint(5);