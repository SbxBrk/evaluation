
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 25176;
FuzzerInjectionPoint(2);
const v1 = v0--;
FuzzerInjectionPoint(3);
const v3 = Math.acosh();
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(6);
        v10++;
FuzzerInjectionPoint(7);
        v10++;
FuzzerInjectionPoint(8);
        v10 * v0;
FuzzerInjectionPoint(9);
        let v14;
FuzzerInjectionPoint(10);
        try { v14 = ("55855").repeat(v3); } catch (e) {}
FuzzerInjectionPoint(11);
        v14.slice(v14);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return a8;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const t14 = f6(4, f6);
FuzzerInjectionPoint(16);
t14(v1, "55855");
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(18);
f6(f6, v3, Math);
FuzzerInjectionPoint(19);