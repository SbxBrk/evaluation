
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function f4(a5, a6, a7, a8) {
FuzzerInjectionPoint(4);
    a8 - a8;
FuzzerInjectionPoint(5);
    a7 >>> a7;
FuzzerInjectionPoint(6);
    a8 !== a8;
FuzzerInjectionPoint(7);
    const v17 = {

        m(a13, a14, a15) {
FuzzerInjectionPoint(9);
            return [Float32Array,a13,a14,a5,a7];
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return a5;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f4(C3, Float32Array, 255, 128);
FuzzerInjectionPoint(15);
class C20 {

}
FuzzerInjectionPoint(17);
f4(f4, C20, 128, Uint16Array);
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(19);
f4();