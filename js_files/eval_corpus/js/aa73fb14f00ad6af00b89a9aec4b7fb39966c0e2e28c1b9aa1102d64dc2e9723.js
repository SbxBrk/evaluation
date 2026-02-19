
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    [536870912,4];
FuzzerInjectionPoint(3);
    function f2(a3) {
FuzzerInjectionPoint(4);
        function f5(a6, a7, a8) {
FuzzerInjectionPoint(5);
            function f10(a11) {
FuzzerInjectionPoint(6);
                [-4.0,1000000000.0,370.4165869704243,-7.276126710574733,4.0,0.1597316824168873];
FuzzerInjectionPoint(7);
                const v21 = {

                    valueOf(a14, a15) {
FuzzerInjectionPoint(9);
                    },

                    o(a17, a18) {
FuzzerInjectionPoint(11);
                    },

                    [255](a20) {
FuzzerInjectionPoint(13);
                    },

                };
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            f10();
FuzzerInjectionPoint(17);
            f10();
FuzzerInjectionPoint(18);
            f10();
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        f5();
FuzzerInjectionPoint(21);
        f5();
FuzzerInjectionPoint(22);
        f5();
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f2();
FuzzerInjectionPoint(25);
    %OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0.apply();
FuzzerInjectionPoint(28);
f0();
FuzzerInjectionPoint(29);
f0();