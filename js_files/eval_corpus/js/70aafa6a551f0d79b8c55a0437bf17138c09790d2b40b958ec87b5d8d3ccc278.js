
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
    for (let i5 = 0, i6 = 10;

        (() => {
FuzzerInjectionPoint(7);
            i5--;
FuzzerInjectionPoint(8);
            let v8 = i6--;
FuzzerInjectionPoint(9);
            v8 = a2;
FuzzerInjectionPoint(10);
            return i6;
FuzzerInjectionPoint(11);
        })();

        ) {
FuzzerInjectionPoint(13);
        i5--;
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
f1(f1);
FuzzerInjectionPoint(21);
const v16 = f1();
FuzzerInjectionPoint(22);
v16.e = v16;
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(24);
f1();