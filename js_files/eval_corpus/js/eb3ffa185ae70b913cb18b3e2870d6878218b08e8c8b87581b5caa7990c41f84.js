
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    class C2 extends Set {

    }
FuzzerInjectionPoint(4);
    class C3 extends Set {

        valueOf(a5, a6, a7, a8) {
FuzzerInjectionPoint(6);
            super.size;
FuzzerInjectionPoint(7);
        }

    }
FuzzerInjectionPoint(9);
    const v10 = new C3();
FuzzerInjectionPoint(10);
    function f11(a12, a13, a14) {
FuzzerInjectionPoint(11);
        let v15;
FuzzerInjectionPoint(12);
        try { v15 = a14.valueOf(a13, a14); } catch (e) {}
FuzzerInjectionPoint(13);
        return v15;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f11(C2, C2, v10);
FuzzerInjectionPoint(16);
    f11();
FuzzerInjectionPoint(17);
    return C2;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
class C18 {

    constructor(a20, a21) {
FuzzerInjectionPoint(21);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(22);
        f0();
FuzzerInjectionPoint(23);
    }

}
FuzzerInjectionPoint(25);
new C18();
FuzzerInjectionPoint(26);
new C18();