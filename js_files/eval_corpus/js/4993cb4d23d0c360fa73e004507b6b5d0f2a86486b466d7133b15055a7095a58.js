
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function F3(a5, a6, a7, a8) {
FuzzerInjectionPoint(3);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v9 = new F3(F3, F3, F3, F3);
FuzzerInjectionPoint(6);
    function f10() {
FuzzerInjectionPoint(7);
        return 9072n;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    class C11 extends f10 {

    }
FuzzerInjectionPoint(11);
    function f12() {
FuzzerInjectionPoint(12);
        C11.__proto__ = v9;
FuzzerInjectionPoint(13);
        F3 instanceof C11;
FuzzerInjectionPoint(14);
        return f10;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f12();
FuzzerInjectionPoint(17);
    f12();
FuzzerInjectionPoint(18);
    %OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(19);
    f12();
FuzzerInjectionPoint(20);
    return f2;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
const t21 = f2();
FuzzerInjectionPoint(23);
t21();