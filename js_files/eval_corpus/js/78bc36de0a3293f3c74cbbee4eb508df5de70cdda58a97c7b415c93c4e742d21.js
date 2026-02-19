
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = {};
FuzzerInjectionPoint(4);
const v2 = [C0];
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
        v9++;
FuzzerInjectionPoint(8);
        const v11 = ("55855").repeat();
FuzzerInjectionPoint(9);
        let v12 = 10;
FuzzerInjectionPoint(10);
        for (; v12--;) {
FuzzerInjectionPoint(11);
            v2.concat(v1, v9, C0);
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        v11.slice(v11);
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return a7;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const t16 = f5(4, f5);
FuzzerInjectionPoint(18);
t16(4, "55855", C0, v2);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f5);
FuzzerInjectionPoint(20);
f5();