
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -15;
FuzzerInjectionPoint(2);
const v3 = new Uint8Array(2959);
FuzzerInjectionPoint(3);
function f4() {
FuzzerInjectionPoint(4);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(5);
        v0 &= v5;
FuzzerInjectionPoint(6);
        v3[74];
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return v0;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
f4();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);