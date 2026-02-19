
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(4);
        class C7 {

            static [a5] = 2682;

        }
FuzzerInjectionPoint(7);
        return a6;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f3();
FuzzerInjectionPoint(10);
    f3();
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(12);
    f3(this, f3, 2682);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F1();