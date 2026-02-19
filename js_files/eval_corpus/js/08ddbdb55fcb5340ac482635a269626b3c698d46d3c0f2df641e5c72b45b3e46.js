
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    function f3(a4, a5) {
FuzzerInjectionPoint(3);
        const t2 = a5.constructor;
FuzzerInjectionPoint(4);
        t2(f3);
FuzzerInjectionPoint(5);
        return f1;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    Promise.resolve(Float32Array);
FuzzerInjectionPoint(8);
    new Promise(f3);
FuzzerInjectionPoint(9);
    return Float32Array;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v11 = f1(f1);
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(14);
f1(v11);
FuzzerInjectionPoint(15);