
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
    v10[0] = v1;
FuzzerInjectionPoint(8);
    v10.map(f7);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C12 extends f2 {

}
FuzzerInjectionPoint(12);
new C12();
FuzzerInjectionPoint(13);
new C12();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(15);
f2(v1, v1, f2);