
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /(D)/mdv;
FuzzerInjectionPoint(2);
const v1 = /xyz{1,}/mus;
FuzzerInjectionPoint(3);
const v2 = { __proto__: v1 };
FuzzerInjectionPoint(4);
const v4 = constructor();
FuzzerInjectionPoint(5);
const v5 = v4.encodeURIComponent(v4, v4, constructor, v4);
FuzzerInjectionPoint(6);
try { v5.split(v0, v2); } catch (e) {}
FuzzerInjectionPoint(7);