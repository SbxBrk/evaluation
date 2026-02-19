
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        for (let [i7, i8] = (() => {
FuzzerInjectionPoint(5);
                0 - 0;
FuzzerInjectionPoint(6);
                return [a3, 10];
FuzzerInjectionPoint(7);
            })();

            i7;

            ) {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
        return a3;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f2();
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
new F0();
FuzzerInjectionPoint(17);
new F0();
FuzzerInjectionPoint(18);
new F0();