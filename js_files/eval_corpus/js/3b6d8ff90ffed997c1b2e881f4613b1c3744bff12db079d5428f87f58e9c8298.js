
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
function f2(a3, a4) {
FuzzerInjectionPoint(7);
    function F5(a7, a8, a9, a10) {
FuzzerInjectionPoint(8);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
        a9(C1);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    eval();
FuzzerInjectionPoint(12);
    return C1;
FuzzerInjectionPoint(13);
}