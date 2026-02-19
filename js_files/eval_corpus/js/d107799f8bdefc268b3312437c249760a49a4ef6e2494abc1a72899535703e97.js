
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(2);
    a4.name = a4;
FuzzerInjectionPoint(3);
    const v14 = {

        m(a8, a9) {
FuzzerInjectionPoint(5);
            try {
FuzzerInjectionPoint(6);
                super.o();
FuzzerInjectionPoint(7);
            } catch(e11) {
FuzzerInjectionPoint(8);
                e11.stack.endsWith(this);
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return a6;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    const v15 = v14.m();
FuzzerInjectionPoint(14);
    v15.e = v15;
FuzzerInjectionPoint(15);
    return f3;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f3("h", 1000000000000.0, "9007199254740992");
FuzzerInjectionPoint(18);
const v17 = f3(f3, f3, f3);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(20);
f3(v17, v17, f3);