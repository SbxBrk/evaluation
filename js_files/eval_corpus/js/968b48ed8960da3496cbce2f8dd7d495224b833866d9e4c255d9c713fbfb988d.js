
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    v1[5] = v1;
FuzzerInjectionPoint(4);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(5);
        const v3 = v1[v2];
FuzzerInjectionPoint(6);
        v3 + v3;
FuzzerInjectionPoint(7);
        v3 >> v3;
FuzzerInjectionPoint(8);
        Number.isNaN();
FuzzerInjectionPoint(9);
        const v8 = v3 >>> v3;
FuzzerInjectionPoint(10);
        v8 || v8;
FuzzerInjectionPoint(11);
        const v10 = v3 != v3;
FuzzerInjectionPoint(12);
        const v13 = !(!(v10 || v10));
FuzzerInjectionPoint(13);
        v13 || v13;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f0();
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(20);
f0();
FuzzerInjectionPoint(21);