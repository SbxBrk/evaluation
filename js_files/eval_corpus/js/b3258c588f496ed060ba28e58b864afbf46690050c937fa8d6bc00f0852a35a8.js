
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C3 {

}
FuzzerInjectionPoint(3);
function f6() {
FuzzerInjectionPoint(4);
    function f7() {
FuzzerInjectionPoint(5);
        function f8(a9, a10) {
FuzzerInjectionPoint(6);
            const v12 = new BigUint64Array();
FuzzerInjectionPoint(7);
            for (const v13 in v12) {
FuzzerInjectionPoint(8);
            }
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f8();
FuzzerInjectionPoint(11);
        f8();
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f7();
FuzzerInjectionPoint(14);
    f7();
FuzzerInjectionPoint(15);
    f7();
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f6();
FuzzerInjectionPoint(18);
f6();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(20);
f6();