
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    constructor(a4, a5, a6, a7) {
FuzzerInjectionPoint(3);
        Math.cos(a6);
FuzzerInjectionPoint(4);
    }

}
FuzzerInjectionPoint(6);
new C2("a", "a", "-9007199254740992");
FuzzerInjectionPoint(7);
function f11(a12) {
FuzzerInjectionPoint(8);
    function f13(a14, a15, a16) {
FuzzerInjectionPoint(9);
        return a12;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    eval(f13.toString());
FuzzerInjectionPoint(12);
    return f11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f11();