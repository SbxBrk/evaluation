
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8Array(512);
FuzzerInjectionPoint(2);
const v6 = constructor().Intl;
FuzzerInjectionPoint(3);
const v7 = v6.DisplayNames;
FuzzerInjectionPoint(4);
try { new v7(v2); } catch (e) {}
FuzzerInjectionPoint(5);
const t4 = v6.DateTimeFormat;
FuzzerInjectionPoint(6);
const v10 = t4(constructor, v2);
FuzzerInjectionPoint(7);
try { v10.formatRange(v10, 5); } catch (e) {}
FuzzerInjectionPoint(8);