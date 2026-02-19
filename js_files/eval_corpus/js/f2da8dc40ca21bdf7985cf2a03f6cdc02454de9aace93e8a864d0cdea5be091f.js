
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    function f5() {
FuzzerInjectionPoint(5);
        function f6() {
FuzzerInjectionPoint(6);
            return f6;
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(9);
            /0s4L/usy.toString();
FuzzerInjectionPoint(10);
            const v10 = [-2147483647];
FuzzerInjectionPoint(11);
            function f13() {
FuzzerInjectionPoint(12);
                function f14(a15, a16, a17, a18) {
FuzzerInjectionPoint(13);
                    return f14;
FuzzerInjectionPoint(14);
                }
FuzzerInjectionPoint(15);
                f14(v10, -6164481, -1311489710, v7);
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            C4.a = v7;
FuzzerInjectionPoint(18);
            [-53112,128,19342,3,268435439,6,9223372036854775807];
FuzzerInjectionPoint(19);
            [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        return f6;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f5();
FuzzerInjectionPoint(24);
    f5();
FuzzerInjectionPoint(25);
    return f0;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
const v24 = f0();
FuzzerInjectionPoint(28);
f0(v24, v24, f0);
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(30);
f0();