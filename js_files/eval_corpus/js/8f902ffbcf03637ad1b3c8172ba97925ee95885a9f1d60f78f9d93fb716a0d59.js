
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
        function f7() {
FuzzerInjectionPoint(7);
            return eval();
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(10);
            /0s4L/usy.toString(v6, v10);
FuzzerInjectionPoint(11);
            function F13() {
FuzzerInjectionPoint(12);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(13);
            }
FuzzerInjectionPoint(14);
            function f15() {
FuzzerInjectionPoint(15);
                return F13;
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            C4.a = v10;
FuzzerInjectionPoint(18);
            const v16 = [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(19);
            try { v16.every(); } catch (e) {}
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
        return a1;
FuzzerInjectionPoint(22);
    }
FuzzerInjectionPoint(23);
    f5();
FuzzerInjectionPoint(24);
    return f5();
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f0(f0, f0, f0);
FuzzerInjectionPoint(27);
f0();
FuzzerInjectionPoint(28);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(29);
f0();