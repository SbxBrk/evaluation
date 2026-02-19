
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f4() {
FuzzerInjectionPoint(3);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
            function f6() {
FuzzerInjectionPoint(5);
                const v10 = {

                    [734026.6329304129](a9) {
FuzzerInjectionPoint(7);
                    },

                };
FuzzerInjectionPoint(9);
                return f0;
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            f6();
FuzzerInjectionPoint(12);
            f6();
FuzzerInjectionPoint(13);
            f6();
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
        function f14(a15, a16, a17) {
FuzzerInjectionPoint(16);
            return f14;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
        return f0;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    f4();
FuzzerInjectionPoint(21);
    const v20 = new Set();
FuzzerInjectionPoint(22);
    function f21() {
FuzzerInjectionPoint(23);
        for (let v22 = 0; v22 < 5; v22++) {
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        let [v23] = v20;
FuzzerInjectionPoint(26);
        return f21;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    const t27 = f21();
FuzzerInjectionPoint(29);
    t27();
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
const v26 = f0();
FuzzerInjectionPoint(32);
f0(f0, v26, v26);
FuzzerInjectionPoint(33);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(34);
f0();