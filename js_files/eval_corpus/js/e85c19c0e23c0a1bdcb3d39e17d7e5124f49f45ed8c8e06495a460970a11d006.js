
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int32Array(15);
FuzzerInjectionPoint(2);
const v5 = new Int32Array();
FuzzerInjectionPoint(3);
function f6(a7, a8) {
FuzzerInjectionPoint(4);
    ({})[105];
FuzzerInjectionPoint(5);
    ~a8;
FuzzerInjectionPoint(6);
    return v5;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f6();
FuzzerInjectionPoint(9);
f6();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(11);
f6();
FuzzerInjectionPoint(12);