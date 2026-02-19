
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /o(?<!)/dvsi;
FuzzerInjectionPoint(2);
const v1 = /\x60/dvg;
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    const v10 = {

        3: v0,

        [Uint32Array](a7, a8) {
FuzzerInjectionPoint(7);
            v1.test(a5);
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v10;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f3(v1, v1);
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3(v11, Uint32Array);