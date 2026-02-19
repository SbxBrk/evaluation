
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new WeakSet();
FuzzerInjectionPoint(2);
function f5(a6, a7) {
FuzzerInjectionPoint(3);
    const v18 = {

        set c(a9) {
FuzzerInjectionPoint(5);
            const v11 = async (a12, a13, a14) => {
FuzzerInjectionPoint(6);
                return arguments;
FuzzerInjectionPoint(7);
            };
FuzzerInjectionPoint(8);
        },

        b: v1,

    };
FuzzerInjectionPoint(11);
    return f5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v19 = f5("w3JNT", f5);
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(16);
f5(v19, WeakSet);