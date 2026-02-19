
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
class C3 extends C2 {

}
FuzzerInjectionPoint(5);
function f4(a5, a6) {
FuzzerInjectionPoint(6);
    const v13 = {

        ["a"](a8, a9, a10, a11) {
FuzzerInjectionPoint(8);
            super[C3];
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    const v14 = (1000).toString();
FuzzerInjectionPoint(12);
    v14 & v14;
FuzzerInjectionPoint(13);
    return f4;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(18);
f4();