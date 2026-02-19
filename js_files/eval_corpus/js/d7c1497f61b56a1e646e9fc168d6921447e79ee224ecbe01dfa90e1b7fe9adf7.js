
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
    function f7(a8, a9) {
FuzzerInjectionPoint(7);
        return f2;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v6.constructor = f7;
FuzzerInjectionPoint(10);
    v6.then(f7);
FuzzerInjectionPoint(11);
    return f7;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0);
FuzzerInjectionPoint(14);
f0(f0);
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(f0);
FuzzerInjectionPoint(17);