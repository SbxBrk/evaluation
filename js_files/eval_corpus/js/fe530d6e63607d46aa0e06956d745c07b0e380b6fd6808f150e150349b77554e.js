
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Int8Array();
FuzzerInjectionPoint(2);
function f2(a3) {
FuzzerInjectionPoint(3);
    function f4(a5) {
FuzzerInjectionPoint(4);
        v1[0] = a5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f4(f2);
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(8);
    return Int8Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f2();
FuzzerInjectionPoint(11);
f2(v1);
FuzzerInjectionPoint(12);
f2(f2);
FuzzerInjectionPoint(13);
new Uint8Array(268435439);
FuzzerInjectionPoint(14);