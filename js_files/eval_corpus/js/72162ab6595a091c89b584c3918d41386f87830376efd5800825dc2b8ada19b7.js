
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1(a3, a4) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    class C10 {

    }
FuzzerInjectionPoint(5);
    class C11 {

    }
FuzzerInjectionPoint(7);
    var e = C11;
FuzzerInjectionPoint(8);
    var e = C10;
FuzzerInjectionPoint(9);
}