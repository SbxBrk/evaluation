
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(197);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    v2[10];
FuzzerInjectionPoint(4);
    function f5(a6, a7) {
FuzzerInjectionPoint(5);
        eval();
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    const v11 = ("1073741823")[2];
FuzzerInjectionPoint(8);
    v11.fixed("1073741823", "1073741823", "1073741823", v11);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f3();
FuzzerInjectionPoint(11);
f3();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
class C16 {

}