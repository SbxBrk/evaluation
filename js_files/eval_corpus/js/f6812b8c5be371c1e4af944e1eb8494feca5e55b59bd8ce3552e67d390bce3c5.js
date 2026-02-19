
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
        async function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
            return a8;
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        f7();
FuzzerInjectionPoint(7);
        return f3;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f3();
FuzzerInjectionPoint(10);
    f3();
FuzzerInjectionPoint(11);
    return a1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
class C15 {

    constructor(a17, a18) {
FuzzerInjectionPoint(16);
        const t15 = this.e;
FuzzerInjectionPoint(17);
        t15();
FuzzerInjectionPoint(18);
        %OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
    }

    e = f0;

}
FuzzerInjectionPoint(22);
const v21 = new C15(C15, C15);
FuzzerInjectionPoint(23);
new C15(v21, f0);