
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        v2++;
FuzzerInjectionPoint(5);
        new ArrayBuffer(v2, ArrayBuffer);
FuzzerInjectionPoint(6);
        const v6 = v1[v2];
FuzzerInjectionPoint(7);
        const v7 = v6 != v6;
FuzzerInjectionPoint(8);
        [-9007199254740992,1000,0,9];
FuzzerInjectionPoint(9);
        v1 ** undefined;
FuzzerInjectionPoint(10);
        v7 || v7;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f0;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);