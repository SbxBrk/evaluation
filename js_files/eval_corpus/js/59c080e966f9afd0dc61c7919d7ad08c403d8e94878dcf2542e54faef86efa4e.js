
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3) {
FuzzerInjectionPoint(4);
    const v4 = { __proto__: C0 };
FuzzerInjectionPoint(5);
    let v5;
FuzzerInjectionPoint(6);
    try { v5 = v4.toString(); } catch (e) {}
FuzzerInjectionPoint(7);
    v5 & v5;
FuzzerInjectionPoint(8);
    return f1;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v8 = f1(f1(), f1);
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(f1, v8);