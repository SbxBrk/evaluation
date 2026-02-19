
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    function f6(a7) {
FuzzerInjectionPoint(3);
    }
FuzzerInjectionPoint(4);
    f6.name.fixed();
FuzzerInjectionPoint(5);
    const v11 = Array(f6.length);
FuzzerInjectionPoint(6);
    v11.lastIndexOf(9n);
FuzzerInjectionPoint(7);
    const v13 = v11.map(f6);
FuzzerInjectionPoint(8);
    try { v13.map(9n); } catch (e) {}
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C15 extends f1 {

}
FuzzerInjectionPoint(12);
const v16 = new C15();
FuzzerInjectionPoint(13);
const t12 = v16.constructor;
FuzzerInjectionPoint(14);
new t12();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();