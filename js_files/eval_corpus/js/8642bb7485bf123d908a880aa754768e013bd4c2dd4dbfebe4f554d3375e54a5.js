
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    a2 == a2;
FuzzerInjectionPoint(3);
    const v12 = {

        p(a7) {
FuzzerInjectionPoint(5);
            return a2;
FuzzerInjectionPoint(6);
        },

        m(a9, a10) {
FuzzerInjectionPoint(8);
            const v11 = { 5: a4 };
FuzzerInjectionPoint(9);
            return a9;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f1("boolean");
FuzzerInjectionPoint(15);
f1("boolean");
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(f1, f1, f1);