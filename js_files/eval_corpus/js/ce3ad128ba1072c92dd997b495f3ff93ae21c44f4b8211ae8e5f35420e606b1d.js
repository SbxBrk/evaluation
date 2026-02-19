
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        v2 | v2;
FuzzerInjectionPoint(5);
        const v4 = v1[v2];
FuzzerInjectionPoint(6);
        let v5 = v4 * v4;
FuzzerInjectionPoint(7);
        v5--;
FuzzerInjectionPoint(8);
        const v7 = v4 != v4;
FuzzerInjectionPoint(9);
        const v8 = v7 || v7;
FuzzerInjectionPoint(10);
        v8 && v8;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    const v11 = -4294967295 != -4294967295;
FuzzerInjectionPoint(13);
    v11 || v11;
FuzzerInjectionPoint(14);
    return v1;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(19);
f0();
FuzzerInjectionPoint(20);