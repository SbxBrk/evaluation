
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        function f7() {
FuzzerInjectionPoint(4);
            for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
                try { undefined.m(); } catch (e) {}
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            return a4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f7.arguments = f7;
FuzzerInjectionPoint(10);
        f7();
FuzzerInjectionPoint(11);
        f7();
FuzzerInjectionPoint(12);
        class C12 extends Date {

        }
FuzzerInjectionPoint(14);
        return a2;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f3(a2, f3(a1, f3()));
FuzzerInjectionPoint(17);
    for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return a1;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
const v17 = f0();
FuzzerInjectionPoint(22);
class C18 {

    constructor(a20, a21) {
FuzzerInjectionPoint(24);
        this.e();
FuzzerInjectionPoint(25);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(26);
    }

    e = f0;

}
FuzzerInjectionPoint(29);
const v23 = new C18(C18, v17);
FuzzerInjectionPoint(30);
const v24 = v23.constructor;
FuzzerInjectionPoint(31);
new v24(v24, C18, v23, v24);