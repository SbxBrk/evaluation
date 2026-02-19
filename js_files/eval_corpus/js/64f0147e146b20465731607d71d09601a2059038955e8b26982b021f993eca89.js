
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

}
FuzzerInjectionPoint(3);
Object.defineProperty(C1, "valueOf", { writable: true, value: Date });
FuzzerInjectionPoint(4);
new C1(C1);