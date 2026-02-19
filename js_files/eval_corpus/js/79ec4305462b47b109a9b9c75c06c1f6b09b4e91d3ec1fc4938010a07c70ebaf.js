
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v12 = {

        valueOf() {
FuzzerInjectionPoint(4);
            class C5 {

            }
FuzzerInjectionPoint(6);
            const v6 = new C5();
FuzzerInjectionPoint(7);
            const v7 = v6.constructor;
FuzzerInjectionPoint(8);
            const v8 = new v7(a3, v7, v7, f0, a1);
FuzzerInjectionPoint(9);
            const v9 = v8.constructor;
FuzzerInjectionPoint(10);
            delete C5.name;
FuzzerInjectionPoint(11);
            return v9.bind(v6, f0);
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v12.valueOf(f0);
FuzzerInjectionPoint(15);
    return a1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v14 = f0(f0, f0, f0);
FuzzerInjectionPoint(18);
f0(f0, v14, f0);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0(v14, f0, f0);