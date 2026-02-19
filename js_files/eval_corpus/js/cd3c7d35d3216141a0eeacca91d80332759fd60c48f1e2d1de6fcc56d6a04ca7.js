
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
class C1 extends f0 {

}
FuzzerInjectionPoint(5);
function f2() {
FuzzerInjectionPoint(6);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(7);
        const v10 = new Array();
FuzzerInjectionPoint(8);
        v10[103] = 3;
FuzzerInjectionPoint(9);
        try { v10.forEach(a7); } catch (e) {}
FuzzerInjectionPoint(10);
        v10[103] = -0.0;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f4();
FuzzerInjectionPoint(13);
    f4();
FuzzerInjectionPoint(14);
    const v15 = {};
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
f2();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();