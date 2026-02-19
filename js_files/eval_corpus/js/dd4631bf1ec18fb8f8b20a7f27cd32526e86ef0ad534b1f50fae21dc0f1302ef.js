
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C6 extends F0 {

    static #h;

    valueOf(a8, a9, a10, a11) {
FuzzerInjectionPoint(7);
        a10 &= -9007199254740992;
FuzzerInjectionPoint(8);
    }

    #p(a13, a14) {
FuzzerInjectionPoint(10);
        a13.#p();
FuzzerInjectionPoint(11);
    }

}
FuzzerInjectionPoint(13);
class C22 {

}
FuzzerInjectionPoint(15);
function f23(a24, a25) {
FuzzerInjectionPoint(16);
    const v26 = { [C22]: a25 };
FuzzerInjectionPoint(17);
    return f23;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
const v32 = { get: f23 };
FuzzerInjectionPoint(20);
function f41(a42, a43, a44) {
FuzzerInjectionPoint(21);
    f23();
FuzzerInjectionPoint(22);
    return ("symbol")[268435439n];
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f41(F0, -268435456, f41());