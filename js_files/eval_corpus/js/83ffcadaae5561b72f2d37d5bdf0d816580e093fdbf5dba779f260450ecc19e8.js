
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(1000);
FuzzerInjectionPoint(2);
const t1 = constructor().Intl.Segmenter;
FuzzerInjectionPoint(3);
const v7 = new t1();
FuzzerInjectionPoint(4);
const v8 = v7.segment(v2);
FuzzerInjectionPoint(5);
const v10 = new BigInt64Array();
FuzzerInjectionPoint(6);
const v11 = v10.constructor;
FuzzerInjectionPoint(7);
try { new v11(v8); } catch (e) {}
FuzzerInjectionPoint(8);