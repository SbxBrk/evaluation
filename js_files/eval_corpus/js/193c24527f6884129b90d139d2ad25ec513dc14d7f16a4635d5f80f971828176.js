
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
            f12.arguments = f12;
FuzzerInjectionPoint(15);
            C4.a = v7;
FuzzerInjectionPoint(16);
            const v13 = [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(17);
            try { v13.every(); } catch (e) {}
FuzzerInjectionPoint(18);
        }
FuzzerInjectionPoint(19);
        return a3;
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f5();
FuzzerInjectionPoint(22);
    f5();
FuzzerInjectionPoint(23);
    return f0;
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
const v17 = f0();
FuzzerInjectionPoint(26);
const v18 = f0();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(28);
f0(v18, v18, v17);