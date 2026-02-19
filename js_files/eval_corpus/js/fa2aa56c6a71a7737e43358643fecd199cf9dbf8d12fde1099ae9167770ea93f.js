
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    const v4 = a3 >>> a3;
FuzzerInjectionPoint(5);
    const v10 = {

        f: a3,

        [-4294967295](a6) {
FuzzerInjectionPoint(8);
        },

        set g(a8) {
FuzzerInjectionPoint(10);
            super.max(a8, C0, a3);
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v10[65536] = v4;
FuzzerInjectionPoint(14);
    v10[65536] = v10;
FuzzerInjectionPoint(15);
    class C12 {

        static n(a14, a15) {
FuzzerInjectionPoint(17);
            "-5" instanceof a14;
FuzzerInjectionPoint(18);
        }

    }
FuzzerInjectionPoint(20);
    try { C12.n(); } catch (e) {}
FuzzerInjectionPoint(21);
    return v10;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f2(-4294967295);
FuzzerInjectionPoint(24);
f2();
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(26);
f2();