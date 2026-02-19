
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = C1.hasOwnProperty;
FuzzerInjectionPoint(4);
try { v2.apply(null); } catch (e) {}