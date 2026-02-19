
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new BigUint64Array();
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v7 = Array();
FuzzerInjectionPoint(4);
    v7[103] = -0.0;
FuzzerInjectionPoint(5);
    const v9 = v7[7];
FuzzerInjectionPoint(6);
    g = v9;
FuzzerInjectionPoint(7);
    switch (-4.0) {

        case v9:
FuzzerInjectionPoint(9);
            break;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();