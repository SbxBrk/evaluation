
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = ([-2147483648,10,10000,4294967297])[3];
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    function f7(a8) {
FuzzerInjectionPoint(4);
        return a8;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v10 = Array(f7.length);
FuzzerInjectionPoint(7);
    try { v10.map(a5); } catch (e) {}
FuzzerInjectionPoint(8);
    v10[0] = v1;
FuzzerInjectionPoint(9);
    v10.map(f7);
FuzzerInjectionPoint(10);
    return v1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
class C13 extends f2 {

}
FuzzerInjectionPoint(14);
new C13();
FuzzerInjectionPoint(15);
new C13();
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2(v1, v1, f2);