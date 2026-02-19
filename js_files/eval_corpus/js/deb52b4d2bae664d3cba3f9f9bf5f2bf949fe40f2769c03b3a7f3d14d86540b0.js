
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
"p" + "p";
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
const v3 = C2.__lookupSetter__;
FuzzerInjectionPoint(5);
try { new v3(); } catch (e) {}