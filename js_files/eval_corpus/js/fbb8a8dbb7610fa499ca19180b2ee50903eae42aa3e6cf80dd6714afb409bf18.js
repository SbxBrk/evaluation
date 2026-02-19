
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    const v7 = f5.length;
FuzzerInjectionPoint(5);
    -(v7 / v7);
FuzzerInjectionPoint(6);
    const v10 = Array(v7);
FuzzerInjectionPoint(7);
    function f11() {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v10.constructor = f11;
FuzzerInjectionPoint(10);
    class C12 {

    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C13 extends f0 {

}
FuzzerInjectionPoint(15);
const v14 = new C13();
FuzzerInjectionPoint(16);
const t15 = v14.constructor;
FuzzerInjectionPoint(17);
new t15();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();