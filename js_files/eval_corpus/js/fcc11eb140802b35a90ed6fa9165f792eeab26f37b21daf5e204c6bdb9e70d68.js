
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
const v7 = new F1();
FuzzerInjectionPoint(7);
function f8(a9, a10, a11) {
FuzzerInjectionPoint(8);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(9);
        C0 > a10;
FuzzerInjectionPoint(10);
        typeof v7 === "symbol";
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);
f8();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(16);
f8();