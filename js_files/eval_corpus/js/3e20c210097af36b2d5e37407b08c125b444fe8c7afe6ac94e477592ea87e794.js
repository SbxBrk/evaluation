
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "f";
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v5 = this.constructor;
FuzzerInjectionPoint(5);
    try { new v5(); } catch (e) {}
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
class C7 extends F1 {

    constructor(a9, a10, a11) {
FuzzerInjectionPoint(9);
        super();
FuzzerInjectionPoint(10);
        v0 = a9;
FuzzerInjectionPoint(11);
        typeof a9 === "object";
FuzzerInjectionPoint(12);
    }

}
FuzzerInjectionPoint(14);
new C7();
FuzzerInjectionPoint(15);
new C7();