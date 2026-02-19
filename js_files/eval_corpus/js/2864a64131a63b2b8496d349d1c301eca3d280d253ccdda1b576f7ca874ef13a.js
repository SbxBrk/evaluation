
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

}
FuzzerInjectionPoint(3);
class C3 extends C2 {

    static ["d"];

}
FuzzerInjectionPoint(6);
function f4(a5, a6) {
FuzzerInjectionPoint(7);
    const v12 = {

        ...a5,

        e: C3,

        ["a"](a8, a9, a10, a11) {
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    const v13 = v12.e;
FuzzerInjectionPoint(14);
    try { v13.call(a5, a6, v12, a5); } catch (e) {}
FuzzerInjectionPoint(15);
    new v13();
FuzzerInjectionPoint(16);
    return a5;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f4();
FuzzerInjectionPoint(19);
f4(C3);
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(21);
f4("a", "d");