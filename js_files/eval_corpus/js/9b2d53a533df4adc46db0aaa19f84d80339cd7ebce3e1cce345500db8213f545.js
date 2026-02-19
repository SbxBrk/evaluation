
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
const v5 = ("63515").constructor.fromCodePoint("63515").padStart("63515", v1);
FuzzerInjectionPoint(5);
try { v5.match(v5); } catch (e) {}