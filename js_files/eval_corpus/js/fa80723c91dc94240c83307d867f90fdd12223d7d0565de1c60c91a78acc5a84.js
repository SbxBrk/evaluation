
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    const v3 = /\p{General_Category=Decimal_Number}/giy.unicode;
FuzzerInjectionPoint(4);
    class C4 {

    }
FuzzerInjectionPoint(6);
    function f5() {
FuzzerInjectionPoint(7);
        !(++C4) != v3;
FuzzerInjectionPoint(8);
        return F0;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    f5();
FuzzerInjectionPoint(11);
    f5();
FuzzerInjectionPoint(12);
    %OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(13);
    f5();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F0();