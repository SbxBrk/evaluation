
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Date {

    constructor(a3) {
FuzzerInjectionPoint(3);
        super();
FuzzerInjectionPoint(4);
        try { WeakSet.apply(Date, a3); } catch (e) {}
FuzzerInjectionPoint(5);
    }

}
FuzzerInjectionPoint(7);
const v6 = new C1(Date);
FuzzerInjectionPoint(8);
v6.length = v6;
FuzzerInjectionPoint(9);
new C1(v6);