
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /abc?/musg;
FuzzerInjectionPoint(2);
const v2 = /W/dsgi;
FuzzerInjectionPoint(3);
v2.c = v2;
FuzzerInjectionPoint(4);
const v3 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    a5.constructor(a5);
FuzzerInjectionPoint(7);
    a5.flags;
FuzzerInjectionPoint(8);
    v3.flags;
FuzzerInjectionPoint(9);
    a6.flags;
FuzzerInjectionPoint(10);
    const v13 = {

        p(a12) {
FuzzerInjectionPoint(12);
            return a5;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v13;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f4(v2, v2);
FuzzerInjectionPoint(18);
f4(v1, 9);
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(20);
f4(v3, v1);