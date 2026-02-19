
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    class C4 {

        m(a6) {
FuzzerInjectionPoint(4);
        }

    }
FuzzerInjectionPoint(6);
    function f7() {
FuzzerInjectionPoint(7);
        const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(9);
            /0s4L/usy.toString(v8, v9);
FuzzerInjectionPoint(10);
            function F12() {
FuzzerInjectionPoint(11);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            function f14() {
FuzzerInjectionPoint(14);
                return F12;
FuzzerInjectionPoint(15);
            }
FuzzerInjectionPoint(16);
            f14.arguments = f14;
FuzzerInjectionPoint(17);
            function f15() {
FuzzerInjectionPoint(18);
            }
FuzzerInjectionPoint(19);
            C4.a = v9;
FuzzerInjectionPoint(20);
            const v16 = [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(21);
            try { v16.every(); } catch (e) {}
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        return f0;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    f7();
FuzzerInjectionPoint(26);
    return f7();
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
const v20 = f0(f0, f0, f0);
FuzzerInjectionPoint(29);
f0(f0, v20, v20);
FuzzerInjectionPoint(30);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(31);
f0();