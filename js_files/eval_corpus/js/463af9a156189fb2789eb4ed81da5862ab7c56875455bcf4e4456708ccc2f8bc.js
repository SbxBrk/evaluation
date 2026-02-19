
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 25176;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
const v3 = Math.acosh();
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    for (let v10 = 0; v10 < 5; v10++) {
FuzzerInjectionPoint(6);
        v10++;
FuzzerInjectionPoint(7);
        v10 * v0;
FuzzerInjectionPoint(8);
        let v13;
FuzzerInjectionPoint(9);
        try { v13 = ("55855").repeat(v3); } catch (e) {}
FuzzerInjectionPoint(10);
        v13.slice(v13);
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return a8;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const t13 = f6(4, f6);
FuzzerInjectionPoint(15);
t13(v3, 4, v0);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(17);
f6();
FuzzerInjectionPoint(18);