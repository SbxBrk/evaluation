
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
            const v9 = /0s4L/usy.toString(v6, v7);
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
            v9 - f5;
FuzzerInjectionPoint(15);
            v6.e = a1;
FuzzerInjectionPoint(16);
            f12.arguments = f12;
FuzzerInjectionPoint(17);
            C4.a = v7;
FuzzerInjectionPoint(18);
            const v14 = [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(19);
            try { v14.every(); } catch (e) {}
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    f5();
FuzzerInjectionPoint(23);
    f5();
FuzzerInjectionPoint(24);
    return f0;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
const v18 = f0();
FuzzerInjectionPoint(27);
const v19 = f0(f0, v18, v18);
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(29);
f0(v19, v18, f0);