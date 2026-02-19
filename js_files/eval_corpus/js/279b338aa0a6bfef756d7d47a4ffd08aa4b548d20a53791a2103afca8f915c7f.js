
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v7 = {

        __proto__: this,

        valueOf(a3, a4) {
FuzzerInjectionPoint(5);
            for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(6);
                try {
FuzzerInjectionPoint(7);
                    super.clear();
FuzzerInjectionPoint(8);
                } catch(e6) {
FuzzerInjectionPoint(9);
                }
FuzzerInjectionPoint(10);
            }
FuzzerInjectionPoint(11);
            return f1;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v7.valueOf();
FuzzerInjectionPoint(15);
    return this;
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