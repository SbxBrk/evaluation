
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = -a2;
FuzzerInjectionPoint(3);
    const v10 = {

        m(a5, a6) {
FuzzerInjectionPoint(5);
            try {
FuzzerInjectionPoint(6);
                super.o();
FuzzerInjectionPoint(7);
            } catch(e8) {
FuzzerInjectionPoint(8);
                e8.stack;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return a5;
FuzzerInjectionPoint(11);
        },

        [-15]: v3,

        __proto__: a2,

    };
FuzzerInjectionPoint(15);
    return v10;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v11 = f1(f1);
FuzzerInjectionPoint(18);
const v12 = f1();
FuzzerInjectionPoint(19);
const v14 = [v12,v12,v12,v12];
FuzzerInjectionPoint(20);
Reflect.apply(v12.m, v11, v14);