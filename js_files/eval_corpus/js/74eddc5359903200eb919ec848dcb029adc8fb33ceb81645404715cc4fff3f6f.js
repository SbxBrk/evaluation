
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-64768,-10];
FuzzerInjectionPoint(2);
const v1 = [27100,3260,5];
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    v0.constructor;
FuzzerInjectionPoint(5);
    const v4 = {};
FuzzerInjectionPoint(6);
    const v8 = {

        ...v4,

        p(a6, a7) {
FuzzerInjectionPoint(9);
            return a7;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    const v9 = v1 == f2;
FuzzerInjectionPoint(13);
    function f10(a11) {
FuzzerInjectionPoint(14);
        return f10;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f10(v8);
FuzzerInjectionPoint(17);
    if (v9) {
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return v8;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f2();
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(24);
f2();