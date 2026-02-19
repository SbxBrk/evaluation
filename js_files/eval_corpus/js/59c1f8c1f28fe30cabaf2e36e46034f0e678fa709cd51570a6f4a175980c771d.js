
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
    const v13 = {

        ...a5,

        c: C3,

        e: C3,

        __proto__: C2,

        [a5]: C2,

        ["a"](a8, a9, a10, a11) {
FuzzerInjectionPoint(14);
            super[C3];
FuzzerInjectionPoint(15);
        },

    };
FuzzerInjectionPoint(17);
    let v14;
FuzzerInjectionPoint(18);
    try { v14 = v13.toString(); } catch (e) {}
FuzzerInjectionPoint(19);
    v14 ?? v14;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f4();
FuzzerInjectionPoint(22);
f4(C3);
FuzzerInjectionPoint(23);
f4(C2);
FuzzerInjectionPoint(24);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(25);
f4(C2, "d");