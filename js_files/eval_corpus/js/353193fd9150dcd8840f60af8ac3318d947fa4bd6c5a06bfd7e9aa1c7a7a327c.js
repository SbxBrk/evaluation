
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C1 extends f0 {

}
FuzzerInjectionPoint(6);
async function* f2(a3, a4) {
FuzzerInjectionPoint(7);
    [C1,a4,await C1];
FuzzerInjectionPoint(8);
    return a3;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(11);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(12);
    f2().next(v7);
FuzzerInjectionPoint(13);
}