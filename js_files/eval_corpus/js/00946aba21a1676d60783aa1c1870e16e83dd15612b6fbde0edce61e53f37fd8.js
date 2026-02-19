
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = new F0();
FuzzerInjectionPoint(5);
function F3() {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    class C5 {

    }
FuzzerInjectionPoint(9);
    function f6() {
FuzzerInjectionPoint(10);
        function f7(a8, a9, a10) {
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
        class C11 {

            [C5] = f7;

            static [v2] = f6;

        }
FuzzerInjectionPoint(16);
        return F0;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f6();
FuzzerInjectionPoint(19);
    %OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
new F3();
FuzzerInjectionPoint(22);
new F3();
FuzzerInjectionPoint(23);
new F3();