
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    function f1() {
FuzzerInjectionPoint(3);
        let v2 = -4.783644909727003;
FuzzerInjectionPoint(4);
        function f3(a4, a5, a6) {
FuzzerInjectionPoint(5);
            const v11 = {

                n(a8, a9) {
FuzzerInjectionPoint(7);
                    ++v2;
FuzzerInjectionPoint(8);
                    return a4;
FuzzerInjectionPoint(9);
                },

            };
FuzzerInjectionPoint(11);
            return v11;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        const v13 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(14);
        class C14 extends Set {

            [v13] = v13;

        }
FuzzerInjectionPoint(17);
        return v13;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    %OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
    f1();
FuzzerInjectionPoint(21);
    return f0;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f0();
FuzzerInjectionPoint(24);
f0();