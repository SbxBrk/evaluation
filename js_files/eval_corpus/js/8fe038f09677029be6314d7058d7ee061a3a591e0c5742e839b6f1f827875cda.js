
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [5.0,-1000.0,-84.18771009065028,4.0,-5.2427617473680294e+306,4.464464696321421,1e-15,-1.6691919242903114e+308,449.86499934466406,-3.0];
FuzzerInjectionPoint(2);
const v5 = constructor().Intl;
FuzzerInjectionPoint(3);
const t2 = v5.NumberFormat;
FuzzerInjectionPoint(4);
const v7 = t2(constructor, v2, v5, v2, v5);
FuzzerInjectionPoint(5);
try { v7.formatRangeToParts("35198", Map); } catch (e) {}
FuzzerInjectionPoint(6);
const t5 = v5.ListFormat;
FuzzerInjectionPoint(7);
const v10 = new t5();
FuzzerInjectionPoint(8);
try { v10.formatToParts(v2); } catch (e) {}
FuzzerInjectionPoint(9);