
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg;
FuzzerInjectionPoint(2);
const v2 = /W/dsgi;
FuzzerInjectionPoint(3);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    v3.flags;
FuzzerInjectionPoint(6);
    a6.flags;
FuzzerInjectionPoint(7);
    const v11 = {

        p(a10) {
FuzzerInjectionPoint(9);
            return a6;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return a5[105];
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4(v2, v2);
FuzzerInjectionPoint(15);
f4(v1.__proto__, 9);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(17);
f4(v3, v1);