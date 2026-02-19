
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1073741824,-2147483648,-681692258,-1073741824,0,10000];
FuzzerInjectionPoint(2);
const v1 = {};
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    v0 >= -949.6340751926214;
FuzzerInjectionPoint(5);
    const v11 = {

        [v1](a8, a9, a10) {
FuzzerInjectionPoint(7);
            return a3;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v12 = f2();
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(15);
f2(v1, v12);