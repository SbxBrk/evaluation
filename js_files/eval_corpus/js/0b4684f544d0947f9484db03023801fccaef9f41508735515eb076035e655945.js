
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = [-469902281,-4096,129,-1326,-39103];
FuzzerInjectionPoint(5);
    try { v5.reduceRight(a3); } catch (e) {}
FuzzerInjectionPoint(6);
    return f1;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
try { f1(C0, C0, C0); } catch (e) {}
FuzzerInjectionPoint(9);
%OptimizeFunctionOnNextCall(f1());
FuzzerInjectionPoint(10);
f1();