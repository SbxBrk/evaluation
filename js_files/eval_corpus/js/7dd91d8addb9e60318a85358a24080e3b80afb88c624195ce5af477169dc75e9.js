
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4() {
FuzzerInjectionPoint(2);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
        const v7 = v5[v6];
FuzzerInjectionPoint(5);
        const v8 = v7 >>> v7;
FuzzerInjectionPoint(6);
        const v9 = v8 == v8;
FuzzerInjectionPoint(7);
        v9 || v9;
FuzzerInjectionPoint(8);
        const v11 = !v9;
FuzzerInjectionPoint(9);
        v11 && v11;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);