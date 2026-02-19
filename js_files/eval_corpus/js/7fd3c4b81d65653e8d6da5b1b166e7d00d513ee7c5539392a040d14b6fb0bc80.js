
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    a4 ?? a4;
FuzzerInjectionPoint(5);
    const v10 = {

        [a2](a7, a8) {
FuzzerInjectionPoint(7);
            a7 ?? a7;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    function f11() {
FuzzerInjectionPoint(11);
        const v13 = {};
FuzzerInjectionPoint(12);
        v13.c = v13;
FuzzerInjectionPoint(13);
        try { ("replace").valueOf(); } catch (e) {}
FuzzerInjectionPoint(14);
        const v17 = {

            8: -663532.7850352083,

            ..."replace",

            [-663532.7850352083]: "replace",

            get a() {
FuzzerInjectionPoint(19);
                return a4;
FuzzerInjectionPoint(20);
            },

        };
FuzzerInjectionPoint(22);
        return v13;
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    const v18 = f11();
FuzzerInjectionPoint(25);
    v18.d = v18;
FuzzerInjectionPoint(26);
    v10.undefined();
FuzzerInjectionPoint(27);
    return C0;
FuzzerInjectionPoint(28);
}
FuzzerInjectionPoint(29);
f1();
FuzzerInjectionPoint(30);
f1();
FuzzerInjectionPoint(31);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(32);
f1();