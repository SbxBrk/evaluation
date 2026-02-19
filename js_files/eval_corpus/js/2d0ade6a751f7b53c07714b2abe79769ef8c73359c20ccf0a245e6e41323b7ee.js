
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [536870912,4];
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        v3 <= v3;
FuzzerInjectionPoint(5);
        const v5 = v3 || v3;
FuzzerInjectionPoint(6);
        v5 / v5;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v7 = v2[7];
FuzzerInjectionPoint(9);
    const v8 = v7 << v7;
FuzzerInjectionPoint(10);
    const v9 = v8 / v8;
FuzzerInjectionPoint(11);
    v9 | v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);