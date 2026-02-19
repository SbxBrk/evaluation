
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        v2--;
FuzzerInjectionPoint(5);
        v2++;
FuzzerInjectionPoint(6);
        const v5 = v1[v2];
FuzzerInjectionPoint(7);
        ~v5;
FuzzerInjectionPoint(8);
        let v7 = v5 * v5;
FuzzerInjectionPoint(9);
        const v8 = v7--;
FuzzerInjectionPoint(10);
        v8 + v8;
FuzzerInjectionPoint(11);
        v5 || v5;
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