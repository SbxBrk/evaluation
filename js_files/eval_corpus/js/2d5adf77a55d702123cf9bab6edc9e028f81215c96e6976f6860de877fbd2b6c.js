
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v2 = "m" % C0;
FuzzerInjectionPoint(4);
const v4 = Math.acosh();
FuzzerInjectionPoint(5);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(6);
    for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(7);
        const v12 = v11 % v11;
FuzzerInjectionPoint(8);
        let v13;
FuzzerInjectionPoint(9);
        try { v13 = ("55855").repeat(v4); } catch (e) {}
FuzzerInjectionPoint(10);
        [v12,v2];
FuzzerInjectionPoint(11);
        v13.slice(v13);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    return a9;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const t14 = f7(4, f7);
FuzzerInjectionPoint(16);
t14();
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(18);
f7();