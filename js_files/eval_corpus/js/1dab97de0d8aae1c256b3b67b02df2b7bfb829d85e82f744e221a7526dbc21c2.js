
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f1(a2) {
FuzzerInjectionPoint(4);
    Map.sub = C0;
FuzzerInjectionPoint(5);
    try { Map.fontsize(); } catch (e) {}
FuzzerInjectionPoint(6);
    let v5;
FuzzerInjectionPoint(7);
    try { v5 = Map.sub(); } catch (e) {}
FuzzerInjectionPoint(8);
    return v5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1(f1(f1));
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(12);
f1(C0);