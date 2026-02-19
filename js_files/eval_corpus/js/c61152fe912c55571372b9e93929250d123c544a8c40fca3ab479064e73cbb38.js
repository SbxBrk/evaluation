
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f1(a2) {
FuzzerInjectionPoint(5);
    for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(8);
            let v4 = 10;
FuzzerInjectionPoint(9);
            v4--;
FuzzerInjectionPoint(10);
            return [0, v4];
FuzzerInjectionPoint(11);
        })();

        i6 < i7;

        i6++) {
FuzzerInjectionPoint(14);
        f0[121] = f0;
FuzzerInjectionPoint(15);
        for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(16);
        }
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    return f0;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v15 = f1(f0);
FuzzerInjectionPoint(21);
const v16 = f1();
FuzzerInjectionPoint(22);
v16.e = v16;
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(24);
f1(v15);