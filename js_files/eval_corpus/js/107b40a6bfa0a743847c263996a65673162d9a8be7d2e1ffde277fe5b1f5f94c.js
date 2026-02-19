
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
function f2() {
FuzzerInjectionPoint(7);
    function f3() {
FuzzerInjectionPoint(8);
        class C4 {

        }
FuzzerInjectionPoint(10);
        for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(11);
            function f7(a8, a9, a10, a11) {
FuzzerInjectionPoint(12);
            }
FuzzerInjectionPoint(13);
            f7(f0, C1);
FuzzerInjectionPoint(14);
            "p" + v5;
FuzzerInjectionPoint(15);
        }
FuzzerInjectionPoint(16);
        return C4;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    %OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(19);
    f3();
FuzzerInjectionPoint(20);
    return C1;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);
f2();