
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [256,512,9];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    let v2 = 1438545294;
FuzzerInjectionPoint(4);
    const v3 = v2--;
FuzzerInjectionPoint(5);
    function f4(a5) {
FuzzerInjectionPoint(6);
        a5.valueOf = v2;
FuzzerInjectionPoint(7);
        return f4;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const t8 = f4(f4);
FuzzerInjectionPoint(10);
    t8(v0);
FuzzerInjectionPoint(11);
    return v3;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%PrepareFunctionForOptimization(f1);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);