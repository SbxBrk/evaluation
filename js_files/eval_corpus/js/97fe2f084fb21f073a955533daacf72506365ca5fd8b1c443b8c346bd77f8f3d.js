
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = new Float32Array(6);
FuzzerInjectionPoint(4);
class C4 {

}
FuzzerInjectionPoint(6);
C4.trailingZeroDisplay = C0;
FuzzerInjectionPoint(7);
try { v3.toLocaleString(C4, C4); } catch (e) {}