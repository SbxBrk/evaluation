
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = "bigint";
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    function f5(a6) {
FuzzerInjectionPoint(5);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        v0 = "function";
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    f5();
FuzzerInjectionPoint(10);
    f5();
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
    f5();
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v11 = new F1(v0, v0);
FuzzerInjectionPoint(15);
new F1(v11, v11);
FuzzerInjectionPoint(16);