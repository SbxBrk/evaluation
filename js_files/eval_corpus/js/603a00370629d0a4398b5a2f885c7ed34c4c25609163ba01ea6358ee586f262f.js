
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-128,1,-4294967296];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = {};
FuzzerInjectionPoint(4);
    v3.a = v3;
FuzzerInjectionPoint(5);
    v3.g = 0;
FuzzerInjectionPoint(6);
    const v4 = {};
FuzzerInjectionPoint(7);
    v4.e = v4;
FuzzerInjectionPoint(8);
    v0[2];
FuzzerInjectionPoint(9);
    let v6 = 0;
FuzzerInjectionPoint(10);
    while ((() => {
FuzzerInjectionPoint(11);
            const v8 = v6 < 6;
FuzzerInjectionPoint(12);
            !v8;
FuzzerInjectionPoint(13);
            return v8;
FuzzerInjectionPoint(14);
        })()) {
FuzzerInjectionPoint(15);
        v6++;
FuzzerInjectionPoint(16);
    }
FuzzerInjectionPoint(17);
    return v0;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f2();
FuzzerInjectionPoint(20);
%PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(22);
f2();
FuzzerInjectionPoint(23);