
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    const v3 = v2.keys();
FuzzerInjectionPoint(4);
    try { v3.forEach(BigUint64Array); } catch (e) {}
FuzzerInjectionPoint(5);
    v3[0] = v3;
FuzzerInjectionPoint(6);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
        const v6 = [v2];
FuzzerInjectionPoint(8);
        const v7 = v3[0];
FuzzerInjectionPoint(9);
        v7[0] = v7;
FuzzerInjectionPoint(10);
        v6[0];
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    let v10 = 1;
FuzzerInjectionPoint(13);
    v10--;
FuzzerInjectionPoint(14);
    v10[0] = v10;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);