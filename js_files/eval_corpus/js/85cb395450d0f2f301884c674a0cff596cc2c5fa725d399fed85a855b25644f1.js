
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v4 = constructor().performance.measure;
FuzzerInjectionPoint(4);
try { v4(C0); } catch (e) {}