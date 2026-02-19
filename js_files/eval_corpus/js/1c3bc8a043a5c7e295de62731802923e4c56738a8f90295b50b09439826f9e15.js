
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        class C5 {

            static h = 7;

        }
FuzzerInjectionPoint(7);
        return this;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f3(f3(f3));
FuzzerInjectionPoint(10);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
    f3();
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
new F1();
FuzzerInjectionPoint(14);
new F1();