
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return -13;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3(a4) {
FuzzerInjectionPoint(5);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(6);
        const t5 = 128;
FuzzerInjectionPoint(7);
        t5["p" + v5] = v5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    for (let [i11, i12] = (() => {
FuzzerInjectionPoint(10);
            0 + 0;
FuzzerInjectionPoint(11);
            return [0, 10];
FuzzerInjectionPoint(12);
        })();

        (() => {
FuzzerInjectionPoint(14);
            let v13 = i12--;
FuzzerInjectionPoint(15);
            v13++;
FuzzerInjectionPoint(16);
            i11 >>= -13;
FuzzerInjectionPoint(17);
            return i12;
FuzzerInjectionPoint(18);
        })();

        ) {
FuzzerInjectionPoint(20);
        f2[121] = f2;
FuzzerInjectionPoint(21);
        for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
    }
FuzzerInjectionPoint(24);
    return f2;
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
f3.call();
FuzzerInjectionPoint(27);
const v21 = f3();
FuzzerInjectionPoint(28);
v21.e = v21;
FuzzerInjectionPoint(29);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(30);
f3();