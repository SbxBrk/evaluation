
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v3 = v2 - v2;
FuzzerInjectionPoint(5);
        v3 + v3;
FuzzerInjectionPoint(6);
        let v5 = v2 >>> v2;
FuzzerInjectionPoint(7);
        v5--;
FuzzerInjectionPoint(8);
        let v7 = ~v2;
FuzzerInjectionPoint(9);
        v7--;
FuzzerInjectionPoint(10);
        const v9 = v1[v2];
FuzzerInjectionPoint(11);
        v9 <= v9;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);