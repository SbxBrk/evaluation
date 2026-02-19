
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(3069);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        const v6 = v2[v5];
FuzzerInjectionPoint(5);
        v6 >> v6;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f4();
FuzzerInjectionPoint(9);
f4();
FuzzerInjectionPoint(10);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);