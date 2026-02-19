
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function F1(a3, a4, a5, a6) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(7);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(8);
        const v11 = C0 > a9;
FuzzerInjectionPoint(9);
        typeof F1;
FuzzerInjectionPoint(10);
        v11 === "symbol";
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v15 = f7(f7, F1, F1);
FuzzerInjectionPoint(15);
f7();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(17);
f7(f7, v15, F1);