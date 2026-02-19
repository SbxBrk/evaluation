
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
const v2 = C1.bind("DzGs6");
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    class C4 {

    }
FuzzerInjectionPoint(7);
    C4.sign = v2;
FuzzerInjectionPoint(8);
    function f5() {
FuzzerInjectionPoint(9);
        try { C4["sign"](); } catch (e) {}
FuzzerInjectionPoint(10);
        return f5;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v8 = f5();
FuzzerInjectionPoint(13);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(14);
    return v8;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
f3();