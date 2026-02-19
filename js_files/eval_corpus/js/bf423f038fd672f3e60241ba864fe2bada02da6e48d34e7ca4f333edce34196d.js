
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Int32Array.length = Int32Array;
FuzzerInjectionPoint(2);
268435456n << 268435456n;
FuzzerInjectionPoint(3);
class C7 {

}
FuzzerInjectionPoint(5);
new C7();
FuzzerInjectionPoint(6);
new Int32Array();