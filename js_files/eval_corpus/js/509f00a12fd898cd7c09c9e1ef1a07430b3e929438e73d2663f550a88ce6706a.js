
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
                try { undefined.m(a1, a4, undefined); } catch (e) {}
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
        f7.arguments = f7;
FuzzerInjectionPoint(9);
        f7();
FuzzerInjectionPoint(10);
        f7();
FuzzerInjectionPoint(11);
        return a5;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    function f11() {
FuzzerInjectionPoint(14);
        let v12 = -163530867;
FuzzerInjectionPoint(15);
        v12--;
FuzzerInjectionPoint(16);
        function f14(a15) {
FuzzerInjectionPoint(17);
            const v16 = { a: v12 };
FuzzerInjectionPoint(18);
            return f3;
FuzzerInjectionPoint(19);
        }
FuzzerInjectionPoint(20);
        const t19 = f14.constructor;
FuzzerInjectionPoint(21);
        f14(t19());
FuzzerInjectionPoint(22);
        return v12;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    f11();
FuzzerInjectionPoint(25);
    f11();
FuzzerInjectionPoint(26);
    const v22 = f11();
FuzzerInjectionPoint(27);
    f3(f3(), a1);
FuzzerInjectionPoint(28);
    f3();
FuzzerInjectionPoint(29);
    return v22;
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f0(f0, f0);
FuzzerInjectionPoint(32);
class C27 {

    constructor(a29, a30) {
FuzzerInjectionPoint(34);
        this.e();
FuzzerInjectionPoint(35);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(36);
    }

    e = f0;

}
FuzzerInjectionPoint(39);
const v32 = new C27();
FuzzerInjectionPoint(40);
const t39 = v32.constructor;
FuzzerInjectionPoint(41);
new t39();