
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        const v14 = {

            ...a5,

            get c() {
FuzzerInjectionPoint(6);
                function f7(a8, a9) {
FuzzerInjectionPoint(7);
                    a9(f3);
FuzzerInjectionPoint(8);
                }
FuzzerInjectionPoint(9);
                const v12 = new Promise(f7);
FuzzerInjectionPoint(10);
                v12.then(-1e-15, f3);
FuzzerInjectionPoint(11);
            },

        };
FuzzerInjectionPoint(13);
        return v14;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    f3(760012.9145354438, f3());
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();