
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [44544,-11,35061,4096,268435440,-2,-9223372036854775808,-5];
FuzzerInjectionPoint(2);
const v3 = constructor(constructor, constructor, v0, constructor, constructor).Intl;
FuzzerInjectionPoint(3);
const v4 = v3.DateTimeFormat;
FuzzerInjectionPoint(4);
let v5;
FuzzerInjectionPoint(5);
try { v5 = v4.supportedLocalesOf(v0); } catch (e) {}
FuzzerInjectionPoint(6);
const v6 = v3.Segmenter;
FuzzerInjectionPoint(7);
const v7 = new v6(constructor);
FuzzerInjectionPoint(8);
const v9 = v7.constructor.prototype;
FuzzerInjectionPoint(9);
try { v9.resolvedOptions(v6, v5); } catch (e) {}
FuzzerInjectionPoint(10);