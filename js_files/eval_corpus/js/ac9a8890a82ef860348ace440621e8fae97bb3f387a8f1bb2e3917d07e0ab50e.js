
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [2,5,-13,1,13,-4294967295,268435440,4294967297];
FuzzerInjectionPoint(2);
for (let v1 = 0; v1 < 5; v1++) {
FuzzerInjectionPoint(3);
    v0.__proto__ = v1.__proto__;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
function F3(a5, a6, a7) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    class C8 {

    }
FuzzerInjectionPoint(9);
    function f9(a10, a11, a12, a13) {
FuzzerInjectionPoint(10);
        try { a13.toExponential(); } catch (e) {}
FuzzerInjectionPoint(11);
        return f9;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f9(C8, v0, f9, v0);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
new F3(F3, v0, v0);