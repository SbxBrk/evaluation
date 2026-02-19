
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /abc?/musg;
FuzzerInjectionPoint(2);
const v1 = /W/dsgi;
FuzzerInjectionPoint(3);
const v2 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    const v7 = Symbol.dispose;
FuzzerInjectionPoint(6);
    const v9 = {

        [v7]() {
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    v9.f = v9;
FuzzerInjectionPoint(11);
    a5.f = a4;
FuzzerInjectionPoint(12);
    return v0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3(v1, v1);
FuzzerInjectionPoint(15);
f3(v0.__proto__, f3);
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(17);
f3(v2, v0);