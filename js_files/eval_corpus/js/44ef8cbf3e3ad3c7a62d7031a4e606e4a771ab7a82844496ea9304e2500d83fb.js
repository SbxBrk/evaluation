
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f5() {
FuzzerInjectionPoint(3);
        const v6 = [11,-46062,11,8402];
FuzzerInjectionPoint(4);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(5);
            f5[v7];
FuzzerInjectionPoint(6);
            function f9() {
FuzzerInjectionPoint(7);
                const v13 = {

                    [734026.6329304129](a12) {
FuzzerInjectionPoint(9);
                    },

                };
FuzzerInjectionPoint(11);
                return f1;
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f9();
FuzzerInjectionPoint(14);
            f9();
FuzzerInjectionPoint(15);
            f9();
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
        function f17(a18, a19, a20) {
FuzzerInjectionPoint(18);
            return f17;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        f17(f17(f17, f17, f17), f1, f1);
FuzzerInjectionPoint(21);
        f17();
FuzzerInjectionPoint(22);
        return v6;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f5[2] = 279029038;
FuzzerInjectionPoint(25);
    const v24 = f5();
FuzzerInjectionPoint(26);
    const v26 = new Set(v24, v24, a2);
FuzzerInjectionPoint(27);
    function f27() {
FuzzerInjectionPoint(28);
        for (let v28 = 0; v28 < 5; v28++) {
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
        Array();
FuzzerInjectionPoint(31);
        let [v31] = v26;
FuzzerInjectionPoint(32);
        return f27;
FuzzerInjectionPoint(33);
    }
FuzzerInjectionPoint(34);
    const v32 = f27();
FuzzerInjectionPoint(35);
    v32();
FuzzerInjectionPoint(36);
    return v32;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f1(f1, f1, 279029038);
FuzzerInjectionPoint(39);
f1(279029038, 279029038, f1);
FuzzerInjectionPoint(40);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(41);
f1();