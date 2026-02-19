
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1() {
FuzzerInjectionPoint(4);
    function f3() {
FuzzerInjectionPoint(5);
        const v6 = typeof Symbol.replace;
FuzzerInjectionPoint(6);
        const v7 = Array === C0;
FuzzerInjectionPoint(7);
        v6 || 536870912;
FuzzerInjectionPoint(8);
        return v7;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    function f10() {
FuzzerInjectionPoint(11);
        const v11 = new f3();
FuzzerInjectionPoint(12);
        const t11 = v11.constructor;
FuzzerInjectionPoint(13);
        t11();
FuzzerInjectionPoint(14);
        return C0;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    %OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(17);
    f10();
FuzzerInjectionPoint(18);
    return C0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);
f1();