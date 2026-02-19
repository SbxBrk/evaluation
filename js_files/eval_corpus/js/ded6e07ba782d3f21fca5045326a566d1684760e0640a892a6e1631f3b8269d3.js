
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
            eval();
FuzzerInjectionPoint(8);
            return eval;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(11);
            /0s4L/usy.toString(v6, v10);
FuzzerInjectionPoint(12);
            function F13() {
FuzzerInjectionPoint(13);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
            }
FuzzerInjectionPoint(15);
            function f15() {
FuzzerInjectionPoint(16);
                return F13;
FuzzerInjectionPoint(17);
            }
FuzzerInjectionPoint(18);
            C4.a = v10;
FuzzerInjectionPoint(19);
            const v16 = [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(20);
            try { v16.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(21);
            try { v16.every(); } catch (e) {}
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        return f7;
FuzzerInjectionPoint(24);
    }
FuzzerInjectionPoint(25);
    const v19 = f5();
FuzzerInjectionPoint(26);
    f5();
FuzzerInjectionPoint(27);
    return v19;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f0();
FuzzerInjectionPoint(30);
const v22 = f0();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(32);
f0(f0, f0, v22);