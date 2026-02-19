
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
        let v7 = arguments;
FuzzerInjectionPoint(6);
        ({"c":a4,"length":v0,...v7} = v7);
FuzzerInjectionPoint(7);
        return F1;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    %OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(10);
    f5();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
new F1();
FuzzerInjectionPoint(13);
new F1(v0, v0);
FuzzerInjectionPoint(14);