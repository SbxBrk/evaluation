
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = 12;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
class C3 extends F0 {

    constructor(a5) {
FuzzerInjectionPoint(7);
        super();
FuzzerInjectionPoint(8);
        gc({ execution: "async" });
FuzzerInjectionPoint(9);
    }

}
FuzzerInjectionPoint(11);
new C3();
FuzzerInjectionPoint(12);
new C3();