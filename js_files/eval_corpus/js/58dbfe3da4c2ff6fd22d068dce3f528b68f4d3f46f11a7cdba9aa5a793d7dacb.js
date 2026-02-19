
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = `source${-4294967296}isExtensible${eval}number`;
FuzzerInjectionPoint(3);
    const v9 = {

        valueOf() {
FuzzerInjectionPoint(5);
            super.e = -4096;
FuzzerInjectionPoint(6);
            return v7;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    eval();
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f1();
FuzzerInjectionPoint(13);
const v12 = f1(v11, -4096, v11);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(v12);
FuzzerInjectionPoint(15);
v12();