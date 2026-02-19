
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(3);
        v4--;
FuzzerInjectionPoint(4);
        let v6 = v4++;
FuzzerInjectionPoint(5);
        v6--;
FuzzerInjectionPoint(6);
        class C8 {

        }
FuzzerInjectionPoint(8);
        for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return f0;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0(f0, f0, f0);
FuzzerInjectionPoint(14);
const v11 = f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0(v11, v11, f0);