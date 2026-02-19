
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
const v2 = v1.constructor;
FuzzerInjectionPoint(5);
let v4;
FuzzerInjectionPoint(6);
try { v4 = Float64Array(v2, v2, v2); } catch (e) {}
FuzzerInjectionPoint(7);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(8);
    const v9 = new v2(a6);
FuzzerInjectionPoint(9);
    const v12 = ({}).constructor.is(v9);
FuzzerInjectionPoint(10);
    function f13(a14) {
FuzzerInjectionPoint(11);
        return f13;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    v4 && v12;
FuzzerInjectionPoint(14);
    return f5;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v16 = f5();
FuzzerInjectionPoint(17);
v16(C0, v16, f5);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(19);
f5();