
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
        const v5 = {};
FuzzerInjectionPoint(5);
        v5.h = v5;
FuzzerInjectionPoint(6);
        new Int32Array();
FuzzerInjectionPoint(7);
        for (let v8 = 0; v8 < 25; v8++) {
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        const v9 = v2[v3];
FuzzerInjectionPoint(10);
        const v10 = [536870887,6];
FuzzerInjectionPoint(11);
        v10[1] = v10;
FuzzerInjectionPoint(12);
        const v11 = v9 instanceof Int16Array;
FuzzerInjectionPoint(13);
        v11 && v11;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f1.call();
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(19);
f1();
FuzzerInjectionPoint(20);