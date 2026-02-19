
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
            const v7 = i5 != i6;
FuzzerInjectionPoint(8);
            const v8 = [536870912,4];
FuzzerInjectionPoint(9);
            try { v8.reduce(a2, f1); } catch (e) {}
FuzzerInjectionPoint(10);
            return v7;
FuzzerInjectionPoint(11);
        })();

        i5++) {
FuzzerInjectionPoint(13);
        f0[121] = f0;
FuzzerInjectionPoint(14);
    }
FuzzerInjectionPoint(15);
    return f0;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f1();
FuzzerInjectionPoint(18);
const v16 = f1(f0);
FuzzerInjectionPoint(19);
v16.e = v16;
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(21);
f1();