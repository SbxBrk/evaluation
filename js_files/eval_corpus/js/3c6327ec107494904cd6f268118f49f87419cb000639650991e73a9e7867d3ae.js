
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483648,10,10000,4294967297];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        return f1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v9 = Array(f6.length);
FuzzerInjectionPoint(7);
    v9[0] = v0;
FuzzerInjectionPoint(8);
    v9.map(f6);
FuzzerInjectionPoint(9);
    return a4;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C11 extends f1 {

}
FuzzerInjectionPoint(13);
new C11();
FuzzerInjectionPoint(14);
new C11();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();