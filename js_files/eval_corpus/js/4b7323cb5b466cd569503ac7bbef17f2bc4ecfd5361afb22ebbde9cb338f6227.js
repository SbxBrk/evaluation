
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
    try { v10.findLast(Array, Array); } catch (e) {}
FuzzerInjectionPoint(9);
    try { v10.map(a5); } catch (e) {}
FuzzerInjectionPoint(10);
    v10[0] = v1;
FuzzerInjectionPoint(11);
    v10.map(f7);
FuzzerInjectionPoint(12);
    return v1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
class C14 extends f2 {

}
FuzzerInjectionPoint(16);
const v15 = new C14();
FuzzerInjectionPoint(17);
const t16 = v15.constructor;
FuzzerInjectionPoint(18);
new t16();
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(20);
f2(v0, v0, f2);