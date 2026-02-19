
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    function f5(a6) {
FuzzerInjectionPoint(3);
        return f0;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v7 = f5.length;
FuzzerInjectionPoint(6);
    v7 + v7;
FuzzerInjectionPoint(7);
    Array.getUTCHours = v7 - (v7 !== v7);
FuzzerInjectionPoint(8);
    return a1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C11 extends f0 {

}
FuzzerInjectionPoint(12);
new C11();
FuzzerInjectionPoint(13);
const v13 = new C11();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0(f0, v13, f0);