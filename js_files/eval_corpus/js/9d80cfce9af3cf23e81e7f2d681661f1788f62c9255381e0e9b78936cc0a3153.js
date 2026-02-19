
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    static get f() {
FuzzerInjectionPoint(3);
    }

}
FuzzerInjectionPoint(5);
const v4 = new Proxy(C1, Reflect);
FuzzerInjectionPoint(6);
const v5 = { ...v4 };