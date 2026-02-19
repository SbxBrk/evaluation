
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
    for (let [i6, i7] = (() => {
FuzzerInjectionPoint(6);
            let v4 = 10;
FuzzerInjectionPoint(7);
            v4--;
FuzzerInjectionPoint(8);
            return [0, v4];
FuzzerInjectionPoint(9);
        })();

        (() => {
FuzzerInjectionPoint(11);
            const v8 = i6 < i7;
FuzzerInjectionPoint(12);
            !v8;
FuzzerInjectionPoint(13);
            return v8;
FuzzerInjectionPoint(14);
        })();

        i6++) {
FuzzerInjectionPoint(16);
        f0[121] = f0;
FuzzerInjectionPoint(17);
        class C15 {

        }
FuzzerInjectionPoint(19);
        for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(20);
        }
FuzzerInjectionPoint(21);
    }
FuzzerInjectionPoint(22);
    return f0;
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
f1(f1);
FuzzerInjectionPoint(25);
const v18 = f1();
FuzzerInjectionPoint(26);
v18.e = v18;
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(28);
f1();