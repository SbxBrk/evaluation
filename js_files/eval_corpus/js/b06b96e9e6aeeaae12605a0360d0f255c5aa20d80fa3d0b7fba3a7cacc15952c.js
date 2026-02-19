
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    const v3 = a2.isPrototypeOf();
FuzzerInjectionPoint(5);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
        const v11 = {

            [1172](a10) {
FuzzerInjectionPoint(8);
            },

        };
FuzzerInjectionPoint(10);
        const t9 = v11[1172].bind(v3);
FuzzerInjectionPoint(11);
        t9();
FuzzerInjectionPoint(12);
        return f5;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(15);
    f5(v3, f5, 1172);
FuzzerInjectionPoint(16);
    return a2;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f1(C0);
FuzzerInjectionPoint(19);
f1(f1);