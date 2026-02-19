
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0.10621942121589822;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        const v4 = v3 / v3;
FuzzerInjectionPoint(6);
        const v5 = v2 >= v0;
FuzzerInjectionPoint(7);
        const v8 = new BigInt64Array(9);
FuzzerInjectionPoint(8);
        try { Object.seal(v8); } catch (e) {}
FuzzerInjectionPoint(9);
        if (v5) {
FuzzerInjectionPoint(10);
            v0 = v4;
FuzzerInjectionPoint(11);
        }
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const t14 = f1();
FuzzerInjectionPoint(16);
t14();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(18);
f1();
FuzzerInjectionPoint(19);