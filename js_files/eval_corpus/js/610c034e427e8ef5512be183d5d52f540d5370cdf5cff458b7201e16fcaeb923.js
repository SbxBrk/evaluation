
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = constructor().Intl;
FuzzerInjectionPoint(2);
const t1 = v3.NumberFormat;
FuzzerInjectionPoint(3);
const v5 = t1();
FuzzerInjectionPoint(4);
try { v5.formatRange(v5, 1000000000.0); } catch (e) {}
FuzzerInjectionPoint(5);
const v8 = v3.Segmenter.prototype;
FuzzerInjectionPoint(6);
try { v8.segment(); } catch (e) {}
FuzzerInjectionPoint(7);