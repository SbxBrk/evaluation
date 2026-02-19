
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    a5 !== a5;
FuzzerInjectionPoint(3);
    const v13 = {

        m(a9, a10, a11) {
FuzzerInjectionPoint(5);
            [Float32Array,a9,a10,a3,a5];
FuzzerInjectionPoint(6);
            return Float32Array;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return a3;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C14 {

}
FuzzerInjectionPoint(13);
const v15 = f2(f2, C14, 128);
FuzzerInjectionPoint(14);
v15(Float32Array, C14, v15, Float32Array, v15);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(16);
f2(C14, 128, v15, f2);