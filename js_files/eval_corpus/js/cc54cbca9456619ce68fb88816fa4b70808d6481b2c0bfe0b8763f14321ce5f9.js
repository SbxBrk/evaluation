
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = { __proto__: C1 };
FuzzerInjectionPoint(4);
const t2 = this.Intl.RelativeTimeFormat;
FuzzerInjectionPoint(5);
const v6 = new t2();
FuzzerInjectionPoint(6);
try { v6.format(Date, v2); } catch (e) {}