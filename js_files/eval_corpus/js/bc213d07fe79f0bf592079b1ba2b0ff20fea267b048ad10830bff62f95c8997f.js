
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    function f2(a3, a4) {
FuzzerInjectionPoint(3);
        return a4;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v6 = new Promise(f2);
FuzzerInjectionPoint(6);
    v6.then(f2);
FuzzerInjectionPoint(7);
    function f8(a9, a10) {
FuzzerInjectionPoint(8);
        return a9;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    v6.constructor = f8;
FuzzerInjectionPoint(11);
    v6.then(f2);
FuzzerInjectionPoint(12);
    return Promise;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0(f0(f0));
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);