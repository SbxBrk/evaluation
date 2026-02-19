
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = this.Intl;
FuzzerInjectionPoint(3);
    const v6 = v5.NumberFormat;
FuzzerInjectionPoint(4);
    const v7 = v6(v5, v6, a2);
FuzzerInjectionPoint(5);
    const v12 = {

        value: v7,

        n(a9, a10) {
FuzzerInjectionPoint(8);
            return a9;
FuzzerInjectionPoint(9);
        },

        valueOf() {
FuzzerInjectionPoint(11);
            return this;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    v12.value;
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v14 = f0();
FuzzerInjectionPoint(18);
f0(v14, f0, v14);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();