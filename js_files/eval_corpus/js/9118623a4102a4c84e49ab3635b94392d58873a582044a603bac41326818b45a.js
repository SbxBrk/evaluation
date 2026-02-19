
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
            i7++;
FuzzerInjectionPoint(8);
            i7++;
FuzzerInjectionPoint(9);
            const v11 = i7 < 4;
FuzzerInjectionPoint(10);
            v1.length **= i7;
FuzzerInjectionPoint(11);
            Math.acosh(Uint8Array);
FuzzerInjectionPoint(12);
            return v11;
FuzzerInjectionPoint(13);
        })();

        i7++) {
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return f3;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
const v18 = f3();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(21);
v18();