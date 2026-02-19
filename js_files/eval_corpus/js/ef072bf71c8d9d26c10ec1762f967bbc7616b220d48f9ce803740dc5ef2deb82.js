
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483648,10,10000,4294967297];
FuzzerInjectionPoint(2);
const v1 = v0[3];
FuzzerInjectionPoint(3);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(4);
    function f7(a8) {
FuzzerInjectionPoint(5);
        return f2;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v10 = Array(f7.length);
FuzzerInjectionPoint(8);
    v10[0] = v1;
FuzzerInjectionPoint(9);
    return v10.find(f7);
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
class C12 extends f2 {

}
FuzzerInjectionPoint(13);
const v13 = new C12();
FuzzerInjectionPoint(14);
const v14 = v13.constructor;
FuzzerInjectionPoint(15);
new v14(f2, v14, v13, C12);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(17);
f2(f2, v0, v14);