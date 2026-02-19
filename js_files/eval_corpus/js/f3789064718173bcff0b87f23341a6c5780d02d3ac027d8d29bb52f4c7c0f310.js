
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
        const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
            /0s4L/usy.toString(v6, v7);
FuzzerInjectionPoint(8);
            function F10() {
FuzzerInjectionPoint(9);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            function f12() {
FuzzerInjectionPoint(12);
                return F10;
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            f12.apply();
FuzzerInjectionPoint(15);
            C4.a = v7;
FuzzerInjectionPoint(16);
            [-53112,128,19342,3,268435439,6,9223372036854775807];
FuzzerInjectionPoint(17);
            [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(18);
            [-9007199254740992,1000,0,9];
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        return f0;
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f5();
FuzzerInjectionPoint(23);
    f5();
FuzzerInjectionPoint(24);
    [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(25);
    return f5;
FuzzerInjectionPoint(26);
}
FuzzerInjectionPoint(27);
f0(f0, f0(), f0);
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(29);
f0();