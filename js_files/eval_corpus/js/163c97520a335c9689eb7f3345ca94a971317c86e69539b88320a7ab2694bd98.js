
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /\xf0\x9f\x92\xa9(?<a>(?<b>(?<c>(?<d>.).).).)u\p{Script=Greek}*/udsiy;
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function f6(a7, a8) {
FuzzerInjectionPoint(6);
    const v13 = {

        __proto__: a8,

        set d(a10) {
FuzzerInjectionPoint(9);
        },

        h: F1,

        c: v0,

        set f(a12) {
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return v13;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f6(-5n, f6(-5n, f6));