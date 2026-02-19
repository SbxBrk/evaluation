
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
Object.defineProperty(C1, "toString", { value: Array });
FuzzerInjectionPoint(4);
try { JSON.parse(C1); } catch (e) {}