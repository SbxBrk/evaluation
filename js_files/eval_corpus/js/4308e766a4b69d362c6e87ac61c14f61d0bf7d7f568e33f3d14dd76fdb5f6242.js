
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    function f6(a7) {
FuzzerInjectionPoint(3);
        const v9 = this.console;
FuzzerInjectionPoint(4);
        v9.trace(a4, v9, a7, a5);
FuzzerInjectionPoint(5);
        return f6;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    f6(-2.2250738585072014e-308);
FuzzerInjectionPoint(8);
    return 6.6244955901811124;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3(6.6244955901811124, 0.7992900037532172);
FuzzerInjectionPoint(11);
f3(-2.2250738585072014e-308);
FuzzerInjectionPoint(12);
class C14 extends f3 {

}
FuzzerInjectionPoint(14);
new C14();