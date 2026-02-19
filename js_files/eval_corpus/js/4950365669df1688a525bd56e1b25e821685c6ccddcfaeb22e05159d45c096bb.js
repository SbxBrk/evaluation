
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6) {
FuzzerInjectionPoint(2);
    function f7(a8, a9) {
FuzzerInjectionPoint(3);
        function f11() {
FuzzerInjectionPoint(4);
            for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(5);
                try { undefined.m(); } catch (e) {}
FuzzerInjectionPoint(6);
            }
FuzzerInjectionPoint(7);
            return undefined;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        f11();
FuzzerInjectionPoint(10);
        f11();
FuzzerInjectionPoint(11);
        return a6;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f7();
FuzzerInjectionPoint(14);
    f7();
FuzzerInjectionPoint(15);
    return f7();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v18 = f4(Uint8ClampedArray, f4);
FuzzerInjectionPoint(18);
class C19 {

    constructor(a21, a22) {
FuzzerInjectionPoint(20);
        this.e(v18);
FuzzerInjectionPoint(21);
        %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(22);
    }

    static m(a25) {
FuzzerInjectionPoint(24);
        const v27 = { 1: arguments };
FuzzerInjectionPoint(25);
    }

    e = f4;

}
FuzzerInjectionPoint(28);
const v28 = new C19(512, Map);
FuzzerInjectionPoint(29);
new C19(v28, v28);