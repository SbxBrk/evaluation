
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = /abc?/musg;
FuzzerInjectionPoint(2);
const v3 = /W/dsgi;
FuzzerInjectionPoint(3);
const v4 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f5(a6, a7) {
FuzzerInjectionPoint(5);
    a7.dotAll;
FuzzerInjectionPoint(6);
    const v11 = {

        p(a10) {
FuzzerInjectionPoint(8);
            return a7;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v2;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f5(v3, v3);
FuzzerInjectionPoint(14);
f5(-1, 9);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(16);
f5(v4, v2);