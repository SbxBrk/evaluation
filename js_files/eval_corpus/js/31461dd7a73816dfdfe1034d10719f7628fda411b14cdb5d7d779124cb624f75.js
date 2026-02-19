
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    a3++;
FuzzerInjectionPoint(3);
    const v11 = {

        get h() {
FuzzerInjectionPoint(5);
            f1(127, a2, 3200, a4);
FuzzerInjectionPoint(6);
            return f1;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return a2;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v12 = f1();
FuzzerInjectionPoint(12);
const v13 = f1(-5.0, f1);
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(v12, v12, -5.0, v13);