
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

    1662560204;

}
FuzzerInjectionPoint(4);
const v1 = new C0();
FuzzerInjectionPoint(5);
Object.defineProperty(v1, 256, { configurable: true, get: Date });