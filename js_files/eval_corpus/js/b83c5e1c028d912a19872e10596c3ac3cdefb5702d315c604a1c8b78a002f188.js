
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 0.10621942121589822;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    for (let v2 = 0; v2 < 5; v2++) {
FuzzerInjectionPoint(4);
        const v3 = v2 / v2;
FuzzerInjectionPoint(5);
        const v4 = v3 >= v0;
FuzzerInjectionPoint(6);
        const v7 = new BigInt64Array(9);
FuzzerInjectionPoint(7);
        try { Object.seal(v7); } catch (e) {}
FuzzerInjectionPoint(8);
        if (v4) {
FuzzerInjectionPoint(9);
            v0 = v3;
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f1;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const t13 = f1();
FuzzerInjectionPoint(15);
t13();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);