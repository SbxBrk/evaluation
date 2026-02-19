
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Set {

    constructor(a3, a4) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        %OptimizeMaglevOnNextCall(C1);
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
new C1();
FuzzerInjectionPoint(8);
const v6 = new C1(Set, C1);
FuzzerInjectionPoint(9);
function F7(a9, a10) {
FuzzerInjectionPoint(10);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(11);
    try { new a9(); } catch (e) {}
FuzzerInjectionPoint(12);
    C1.__proto__ = v6;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F7();
FuzzerInjectionPoint(15);
new F7(C1);