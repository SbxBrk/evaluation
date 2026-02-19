
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v7 = `source${-4294967296}isExtensible${eval}number`;
FuzzerInjectionPoint(3);
    const v11 = {

        valueOf(a9) {
FuzzerInjectionPoint(5);
            return a3;
FuzzerInjectionPoint(6);
        },

        type: v7,

        maxByteLength: -4294967296,

        valueOf() {
FuzzerInjectionPoint(10);
            super.e = -4096;
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    eval();
FuzzerInjectionPoint(15);
    return f1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v13 = f1();
FuzzerInjectionPoint(18);
const v14 = f1();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(v14);
FuzzerInjectionPoint(20);
v14(f1, v13, f1);