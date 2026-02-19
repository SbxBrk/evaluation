
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new BigUint64Array(512, 512, 512);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    512 in a4;
FuzzerInjectionPoint(4);
    class C8 {

    }
FuzzerInjectionPoint(6);
    return C8;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v9 = f3(v2);
FuzzerInjectionPoint(9);
f3(v9);
FuzzerInjectionPoint(10);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(11);
f3(v9);