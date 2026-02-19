
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = undefined;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [511777241];
FuzzerInjectionPoint(4);
    v2[4] = v2;
FuzzerInjectionPoint(5);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(6);
        const v4 = v2[v3];
FuzzerInjectionPoint(7);
        const v5 = v0--;
FuzzerInjectionPoint(8);
        v5 - v5;
FuzzerInjectionPoint(9);
        -v4;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);