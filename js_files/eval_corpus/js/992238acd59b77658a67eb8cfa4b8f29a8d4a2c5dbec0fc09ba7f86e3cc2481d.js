
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v11 = {

        m(a5, a6) {
FuzzerInjectionPoint(4);
            try {
FuzzerInjectionPoint(5);
                super.o();
FuzzerInjectionPoint(6);
            } catch(e8) {
FuzzerInjectionPoint(7);
                e8.stack.endsWith(this);
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
            return a3;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    v11.m(v11, f0);
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v13 = f0(f0, f0, f0);
FuzzerInjectionPoint(16);
f0(v13, f0, f0);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(v13, v13, f0);