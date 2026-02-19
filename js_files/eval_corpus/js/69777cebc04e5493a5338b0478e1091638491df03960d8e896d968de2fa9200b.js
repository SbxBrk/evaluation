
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
            +10;
FuzzerInjectionPoint(7);
            return [0, 10];
FuzzerInjectionPoint(8);
        })();

        i6 < i7;

        i6++) {
FuzzerInjectionPoint(11);
        f0[121] = f0;
FuzzerInjectionPoint(12);
        for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(13);
        }
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
const v16 = f1();
FuzzerInjectionPoint(19);
v16.e = v16;
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();