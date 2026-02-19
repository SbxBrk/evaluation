
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
("NEGATIVE_INFINITY").match(/nv/dg);
FuzzerInjectionPoint(2);
class C3 {

    static 11 = "NEGATIVE_INFINITY";

}
FuzzerInjectionPoint(5);
function F5(a7, a8) {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
    const v9 = [27100,3260,5];
FuzzerInjectionPoint(8);
    function f10() {
FuzzerInjectionPoint(9);
        v9 == f10;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    %OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(12);
    f10();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F5();
FuzzerInjectionPoint(15);
new F5();