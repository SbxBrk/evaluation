
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = this.Intl;
FuzzerInjectionPoint(4);
const v3 = v2.Locale;
FuzzerInjectionPoint(5);
let v4;
FuzzerInjectionPoint(6);
try { v4 = new v3(C0); } catch (e) {}
FuzzerInjectionPoint(7);
const v5 = v2.v8BreakIterator();
FuzzerInjectionPoint(8);
v5.first(C0, v4, v5);