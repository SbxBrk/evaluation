
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = {};
FuzzerInjectionPoint(2);
const v3 = new Proxy(Date, v1);
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    function F7(a9, a10) {
FuzzerInjectionPoint(5);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
        new v3();
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    new F7(Date, a6);
FuzzerInjectionPoint(9);
    return a6;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f4(f4(), Proxy);
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(13);
f4(v3, v1);
FuzzerInjectionPoint(14);