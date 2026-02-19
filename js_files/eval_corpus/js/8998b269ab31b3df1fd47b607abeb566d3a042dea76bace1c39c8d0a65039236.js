
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483648,10,10000,4294967297];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    function f6(a7) {
FuzzerInjectionPoint(4);
        return a7;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    const v9 = Array(f6.length);
FuzzerInjectionPoint(7);
    v9.slice(a2, a4);
FuzzerInjectionPoint(8);
    try { v9.map(); } catch (e) {}
FuzzerInjectionPoint(9);
    v9[0] = v0;
FuzzerInjectionPoint(10);
    v9.map(f6);
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
class C13 extends f1 {

}
FuzzerInjectionPoint(15);
const v14 = new C13();
FuzzerInjectionPoint(16);
v14.constructor = f1;
FuzzerInjectionPoint(17);
const v15 = v14.constructor;
FuzzerInjectionPoint(18);
v15(v15, v15);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();