
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v5 = {};
FuzzerInjectionPoint(3);
    function F6(a8, a9) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
        const v10 = this.constructor;
FuzzerInjectionPoint(6);
        try { new v10(F6); } catch (e) {}
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    class C12 extends F6 {

        constructor(a14, a15, a16) {
FuzzerInjectionPoint(10);
            Date(a2);
FuzzerInjectionPoint(11);
            super();
FuzzerInjectionPoint(12);
        }

    }
FuzzerInjectionPoint(14);
    new C12(a2, f1, 9);
FuzzerInjectionPoint(15);
    return f1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
f1();