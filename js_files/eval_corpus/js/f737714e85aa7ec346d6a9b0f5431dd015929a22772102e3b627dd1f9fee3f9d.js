
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
class C2 extends C1 {

}
FuzzerInjectionPoint(5);
function f3(a4, a5) {
FuzzerInjectionPoint(6);
    const v11 = {

        e: C2,

        ["a"](a7, a8, a9, a10) {
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    const v12 = v11.e;
FuzzerInjectionPoint(12);
    try { v12.call(); } catch (e) {}
FuzzerInjectionPoint(13);
    new v12();
FuzzerInjectionPoint(14);
    return a5;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(19);
f3();