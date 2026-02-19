
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Map();
FuzzerInjectionPoint(2);
new Int8Array();
FuzzerInjectionPoint(3);
let v5 = -5828;
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
        v5 = v7 >>> v7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f6();
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(12);
f6();
FuzzerInjectionPoint(13);