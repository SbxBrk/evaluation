
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
v1.has = v1;
FuzzerInjectionPoint(4);
const v3 = new Proxy(v0, v1);
FuzzerInjectionPoint(5);
const v7 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(6);
try { v7.supportedLocalesOf(v3); } catch (e) {}
FuzzerInjectionPoint(7);