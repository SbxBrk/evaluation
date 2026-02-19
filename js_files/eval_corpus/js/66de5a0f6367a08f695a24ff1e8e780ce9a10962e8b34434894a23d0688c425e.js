
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
let v1;
FuzzerInjectionPoint(4);
try { v1 = new C0(); } catch (e) {}
FuzzerInjectionPoint(5);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(6);
    function f7() {
FuzzerInjectionPoint(7);
        return f7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    let v8 = -f7;
FuzzerInjectionPoint(10);
    v8 &= 14;
FuzzerInjectionPoint(11);
    const t10 = ([503.8055372268486,7.589397287671613,697449.6978072859,-4.0]).constructor;
FuzzerInjectionPoint(12);
    t10(v8).push(v1);
FuzzerInjectionPoint(13);
    return v1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2(f2, C0, C0);
FuzzerInjectionPoint(16);
f2();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();