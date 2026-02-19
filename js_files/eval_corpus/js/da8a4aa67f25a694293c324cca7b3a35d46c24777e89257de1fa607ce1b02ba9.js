
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

    constructor(a3, a4) {
FuzzerInjectionPoint(6);
        super();
FuzzerInjectionPoint(7);
        Object.defineProperty(this, "b", { configurable: true, enumerable: true, set: f0 });
FuzzerInjectionPoint(8);
        Object.defineProperty(this, "b", { configurable: true, get: f0 });
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C1(f0, f0);