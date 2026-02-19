
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v2;
FuzzerInjectionPoint(2);
try { v2 = (9).reduce(); } catch (e) {}
FuzzerInjectionPoint(3);
const v5 = this.Intl.NumberFormat;
FuzzerInjectionPoint(4);
const v6 = v5(v5, this);
FuzzerInjectionPoint(5);
try { v6.formatRangeToParts(v2, Uint16Array); } catch (e) {}
FuzzerInjectionPoint(6);