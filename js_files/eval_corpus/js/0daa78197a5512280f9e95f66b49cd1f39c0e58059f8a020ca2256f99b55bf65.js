
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(3352);
FuzzerInjectionPoint(2);
class C4 {

}
FuzzerInjectionPoint(4);
try { C4.apply(2, v2); } catch (e) {}