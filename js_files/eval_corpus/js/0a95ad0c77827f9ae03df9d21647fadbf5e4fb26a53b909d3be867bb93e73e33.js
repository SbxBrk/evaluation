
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
                try { undefined.m(a1, f0); } catch (e) {}
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            return f0;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f7();
FuzzerInjectionPoint(10);
        return f7();
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f3(a2, f0);
FuzzerInjectionPoint(13);
    f3(f0, f3);
FuzzerInjectionPoint(14);
    return f3(f3(), f0);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0(f0, f0);
FuzzerInjectionPoint(17);
class C16 {

    constructor(a18, a19) {
FuzzerInjectionPoint(19);
        this.e();
FuzzerInjectionPoint(20);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(21);
    }

    e = f0;

}
FuzzerInjectionPoint(24);
const v21 = new C16(f0, f0);
FuzzerInjectionPoint(25);
const t24 = v21.e;
FuzzerInjectionPoint(26);
t24();