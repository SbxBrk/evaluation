
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    function f4(a5, a6) {
FuzzerInjectionPoint(3);
        function f8() {
FuzzerInjectionPoint(4);
            for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
                try { undefined.m(); } catch (e) {}
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            return a5;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f8();
FuzzerInjectionPoint(10);
        f8();
FuzzerInjectionPoint(11);
        f8();
FuzzerInjectionPoint(12);
        return a5;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v13 = f4(a2, f1);
FuzzerInjectionPoint(15);
    const v14 = f4(f4);
FuzzerInjectionPoint(16);
    const t15 = f4(v14);
FuzzerInjectionPoint(17);
    f4(t15(f4, v13, v14), a2);
FuzzerInjectionPoint(18);
    return a2;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const t19 = f1(f1);
FuzzerInjectionPoint(21);
t19();
FuzzerInjectionPoint(22);
class C20 {

    e = f1;

}
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(26);
const v21 = new C20();
FuzzerInjectionPoint(27);
const t26 = v21.e;
FuzzerInjectionPoint(28);
t26();