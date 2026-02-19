
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor(-1n, constructor, constructor, constructor).Intl;
FuzzerInjectionPoint(2);
const v4 = v3.DisplayNames;
FuzzerInjectionPoint(3);
try { new v4(-1n, v3); } catch (e) {}
FuzzerInjectionPoint(4);
const t3 = v3.Segmenter;
FuzzerInjectionPoint(5);
new t3();
FuzzerInjectionPoint(6);