
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 51639;
FuzzerInjectionPoint(2);
class C1 {

}
FuzzerInjectionPoint(4);
function f2() {
FuzzerInjectionPoint(5);
    const v3 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    v0 = -1671812276;
FuzzerInjectionPoint(7);
    const v5 = -Infinity;
FuzzerInjectionPoint(8);
    function f6(a7) {
FuzzerInjectionPoint(9);
        const v11 = {

            set b(a9) {
FuzzerInjectionPoint(11);
                C1 === v3;
FuzzerInjectionPoint(12);
            },

            a: v5,

        };
FuzzerInjectionPoint(15);
        return a7;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return -1671812276;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
f2();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(22);
f2();