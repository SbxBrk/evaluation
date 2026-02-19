
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        const v4 = v2[v3];
FuzzerInjectionPoint(5);
        const v5 = v4 || v4;
FuzzerInjectionPoint(6);
        try { v4(v5, v5); } catch (e) {}
FuzzerInjectionPoint(7);
        Array();
FuzzerInjectionPoint(8);
        v5 - v5;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return Array;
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