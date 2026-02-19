
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

}
FuzzerInjectionPoint(3);
const v2 = new C1();
FuzzerInjectionPoint(4);
const v3 = v2.getUTCSeconds();
FuzzerInjectionPoint(5);
const t3 = this.Intl.Locale;
FuzzerInjectionPoint(6);
const v8 = new t3("object");
FuzzerInjectionPoint(7);
const v9 = v8.getHourCycles;
FuzzerInjectionPoint(8);
try { v9.call(v3); } catch (e) {}