
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        function F5() {
FuzzerInjectionPoint(5);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        class C7 extends F5 {

            static get c() {
FuzzerInjectionPoint(9);
            }

            static c = 536870889;

        }
FuzzerInjectionPoint(12);
        return F0;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f2();
FuzzerInjectionPoint(15);
    f2();
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
    f2(this);
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
new F0();