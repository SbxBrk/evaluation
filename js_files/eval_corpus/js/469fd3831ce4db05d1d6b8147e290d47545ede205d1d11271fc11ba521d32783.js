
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
            return a2;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f7();
FuzzerInjectionPoint(10);
        f7();
FuzzerInjectionPoint(11);
        f7();
FuzzerInjectionPoint(12);
        return a4;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    f3();
FuzzerInjectionPoint(15);
    const v14 = f3(f3(f3, f0), f0);
FuzzerInjectionPoint(16);
    f3(v14, v14);
FuzzerInjectionPoint(17);
    return a1;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f0(f0, f0);
FuzzerInjectionPoint(20);
class C17 {

    constructor(a19, a20) {
FuzzerInjectionPoint(22);
        this.e(a19, a20);
FuzzerInjectionPoint(23);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(24);
    }

    e = f0;

}
FuzzerInjectionPoint(27);
const v22 = new C17(f0, C17);
FuzzerInjectionPoint(28);
const t27 = v22.e;
FuzzerInjectionPoint(29);
t27();