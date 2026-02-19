
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v1 = new C0();
FuzzerInjectionPoint(4);
function f3(a4, a5) {
FuzzerInjectionPoint(5);
    for (let i7 = 0;

        (() => {
FuzzerInjectionPoint(7);
            const v9 = i7 < 4;
FuzzerInjectionPoint(8);
            v1.length **= i7;
FuzzerInjectionPoint(9);
            Math.acosh(Uint8Array);
FuzzerInjectionPoint(10);
            return v9;
FuzzerInjectionPoint(11);
        })();

        i7++) {
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    return f3;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
const v16 = f3(C0, C0);
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(19);
v16(f3, f3);