
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    function f2(a3) {
FuzzerInjectionPoint(5);
        return a3 ^ (a3 !== C0);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    try { f1(); } catch (e) {}
FuzzerInjectionPoint(8);
    f2();
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1();