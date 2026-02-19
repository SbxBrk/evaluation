
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
        return a3;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v6 = new Promise(f2);
FuzzerInjectionPoint(6);
    v6.then();
FuzzerInjectionPoint(7);
    return Promise;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v9 = f0(f0(f0));
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(11);
f0(v9);
FuzzerInjectionPoint(12);