
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toPrimitive;
FuzzerInjectionPoint(2);
const v4 = constructor().Intl;
FuzzerInjectionPoint(3);
const v5 = v4.DisplayNames;
FuzzerInjectionPoint(4);
try { new v5(); } catch (e) {}
FuzzerInjectionPoint(5);
const t4 = v4.Segmenter;
FuzzerInjectionPoint(6);
const v8 = new t4();
FuzzerInjectionPoint(7);
try { v8.segment(v1); } catch (e) {}
FuzzerInjectionPoint(8);