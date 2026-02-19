
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array();
FuzzerInjectionPoint(2);
const v5 = constructor(v2, Int32Array, constructor, Int8Array).Intl;
FuzzerInjectionPoint(3);
const v6 = v5.DisplayNames;
FuzzerInjectionPoint(4);
try { v6(constructor); } catch (e) {}
FuzzerInjectionPoint(5);
try { new v6(); } catch (e) {}
FuzzerInjectionPoint(6);
const t5 = v5.Segmenter;
FuzzerInjectionPoint(7);
const v10 = new t5();
FuzzerInjectionPoint(8);
v10.segment(v2).containing(Int8Array);
FuzzerInjectionPoint(9);