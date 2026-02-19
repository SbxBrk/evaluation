
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2147483649,255,14,8,-1,-7,5,-1073741824,1073741824,-35083];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        const v4 = v2 / v2;
FuzzerInjectionPoint(6);
        const v5 = delete v0[10];
FuzzerInjectionPoint(7);
        const v9 = f1 - f1;
FuzzerInjectionPoint(8);
        v5 / 268435440;
FuzzerInjectionPoint(9);
        Math.acos(-9);
FuzzerInjectionPoint(10);
        v4 * 268435440;
FuzzerInjectionPoint(11);
        const v13 = -v4;
FuzzerInjectionPoint(12);
        Math.asin(v9);
FuzzerInjectionPoint(13);
        Math.log1p(v13);
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return v2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(20);
f1();
FuzzerInjectionPoint(21);