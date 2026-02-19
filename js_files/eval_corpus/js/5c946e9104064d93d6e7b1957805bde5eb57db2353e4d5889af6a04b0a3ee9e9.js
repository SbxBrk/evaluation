
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C5 {

    static toString(a7, a8, a9, a10) {
FuzzerInjectionPoint(3);
        super.c;
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
function f14(a15, a16, a17) {
FuzzerInjectionPoint(7);
    a15 - a15;
FuzzerInjectionPoint(8);
    a17--;
FuzzerInjectionPoint(9);
    const v23 = {

        [Set](a21, a22) {
FuzzerInjectionPoint(11);
        },

        d: a17,

        ...Int32Array,

    };
FuzzerInjectionPoint(15);
    return a17;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f14(1000, 1000, 9);
FuzzerInjectionPoint(18);
f14(Int32Array, Int32Array, Int32Array);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f14);
FuzzerInjectionPoint(20);
f14();