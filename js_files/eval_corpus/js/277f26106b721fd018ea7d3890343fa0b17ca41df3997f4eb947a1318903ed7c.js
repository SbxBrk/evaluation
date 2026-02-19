
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
class C10 {

    static #m(a12, a13, a14) {
FuzzerInjectionPoint(5);
        Int8Array.#m();
FuzzerInjectionPoint(6);
    }

    constructor(a17, a18) {
FuzzerInjectionPoint(8);
        try {
FuzzerInjectionPoint(9);
        } finally {
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
function f20(a21) {
FuzzerInjectionPoint(14);
    a21 >>> a21;
FuzzerInjectionPoint(15);
    const v28 = {

        f: a21,

        [-4294967295](a24) {
FuzzerInjectionPoint(18);
        },

        set g(a26) {
FuzzerInjectionPoint(20);
            super.max(a26, C3, a21);
FuzzerInjectionPoint(21);
        },

    };
FuzzerInjectionPoint(23);
    return "a";
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f20();
FuzzerInjectionPoint(26);
f20();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f20);
FuzzerInjectionPoint(28);
f20();