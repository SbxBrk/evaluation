
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 4294967295;
FuzzerInjectionPoint(2);
function F1(a3, a4) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    function f5(a6) {
FuzzerInjectionPoint(5);
        for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        let v8 = arguments;
FuzzerInjectionPoint(8);
        ({"c":a4,"length":v0,...v8} = v8);
FuzzerInjectionPoint(9);
        return v8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(12);
    f5(f5);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F1(v0, F1);
FuzzerInjectionPoint(15);
new F1();
FuzzerInjectionPoint(16);