
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    for (let [i16, i17] = (() => {
FuzzerInjectionPoint(3);
            function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
                function F6(a8) {
FuzzerInjectionPoint(5);
                    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
                    gc("async");
FuzzerInjectionPoint(7);
                }
FuzzerInjectionPoint(8);
                new F6();
FuzzerInjectionPoint(9);
                return f2;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            f2(f2(f2, f2, f2));
FuzzerInjectionPoint(12);
            %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(13);
            return [0, 10];
FuzzerInjectionPoint(14);
        })();

        (() => {
FuzzerInjectionPoint(16);
            function f18() {
FuzzerInjectionPoint(17);
                return f18;
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            return i16;
FuzzerInjectionPoint(20);
        })();

        ) {
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    return f0;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f0.apply();
FuzzerInjectionPoint(26);
f0();
FuzzerInjectionPoint(27);
f0();