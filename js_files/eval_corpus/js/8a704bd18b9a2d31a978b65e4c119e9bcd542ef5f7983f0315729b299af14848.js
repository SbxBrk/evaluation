
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f8(a9, a10, a11) {
FuzzerInjectionPoint(4);
        class C12 extends Set {

        }
FuzzerInjectionPoint(6);
        "-12224" in C12;
FuzzerInjectionPoint(7);
        return f8;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f8(Set, f8(F1, Set, "-12224"), F1);
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f8);
FuzzerInjectionPoint(11);
    f8();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F1(Set, Set, F1, F1);
FuzzerInjectionPoint(14);
new F1();