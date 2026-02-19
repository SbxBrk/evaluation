
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Map {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = {};
FuzzerInjectionPoint(5);
    try { v5.forEach(a3); } catch (e) {}
FuzzerInjectionPoint(6);
    typeof C1 === "bigint";
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2(C1, C1);
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
f2(Map, C1);