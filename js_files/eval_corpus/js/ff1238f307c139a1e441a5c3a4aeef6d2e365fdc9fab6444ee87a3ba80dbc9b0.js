
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /[\cZ]?/udgiy;
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    const v5 = {

        ...v0,

        get f() {
FuzzerInjectionPoint(6);
            return v0;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    v5[105];
FuzzerInjectionPoint(10);
    class C7 {

    }
FuzzerInjectionPoint(12);
    ~C7;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v9 = f1();
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
f1(v9, v9);