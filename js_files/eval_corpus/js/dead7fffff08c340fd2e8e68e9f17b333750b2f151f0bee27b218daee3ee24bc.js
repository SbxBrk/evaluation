
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = (1).toFixed(1);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v4 = 0 > v1;
FuzzerInjectionPoint(4);
    const t3 = {};
FuzzerInjectionPoint(5);
    t3.g = v4;
FuzzerInjectionPoint(6);
    const v7 = {

        get a() {
FuzzerInjectionPoint(8);
            return this;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2();