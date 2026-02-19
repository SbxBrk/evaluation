
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 extends C0 {

}
FuzzerInjectionPoint(5);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(6);
    class C6 {

    }
FuzzerInjectionPoint(8);
    Math.hypot(C1);
FuzzerInjectionPoint(9);
    function f9() {
FuzzerInjectionPoint(10);
        const v10 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(11);
        for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(12);
            const v12 = /0s4L/usy;
FuzzerInjectionPoint(13);
            v12.toString(v10, v11);
FuzzerInjectionPoint(14);
            function F14() {
FuzzerInjectionPoint(15);
                if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(16);
            }
FuzzerInjectionPoint(17);
            function f16() {
FuzzerInjectionPoint(18);
                return F14;
FuzzerInjectionPoint(19);
            }
FuzzerInjectionPoint(20);
            f16.arguments = f16;
FuzzerInjectionPoint(21);
            v12.length = 8;
FuzzerInjectionPoint(22);
            C6.a = v11;
FuzzerInjectionPoint(23);
            const v18 = [1073741825,9007199254740990,11265,60010,-57160,1000,3,0];
FuzzerInjectionPoint(24);
            try { v18.every(); } catch (e) {}
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
        return Math;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    f9();
FuzzerInjectionPoint(29);
    f9();
FuzzerInjectionPoint(30);
    return a5;
FuzzerInjectionPoint(31);
}
FuzzerInjectionPoint(32);
const v22 = f2(C0, f2, f2);
FuzzerInjectionPoint(33);
f2();
FuzzerInjectionPoint(34);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(35);
f2(C1, v22, C1);