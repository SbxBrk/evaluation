
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    class C4 extends a3 {

    }
FuzzerInjectionPoint(4);
    const v11 = {

        toString(a6, a7, a8, a9) {
FuzzerInjectionPoint(6);
            a8(this, 0);
FuzzerInjectionPoint(7);
            return a6;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    try { v11.toString(v11, C4, f1); } catch (e) {}
FuzzerInjectionPoint(11);
    return v11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
function f13(a14, a15, a16) {
FuzzerInjectionPoint(14);
    return a16;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1(f13, f13);