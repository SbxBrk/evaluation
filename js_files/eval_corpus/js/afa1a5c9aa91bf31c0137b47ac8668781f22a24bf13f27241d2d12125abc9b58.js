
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
            v4++;
FuzzerInjectionPoint(8);
            return [0, v4];
FuzzerInjectionPoint(9);
        })();

        (() => {
FuzzerInjectionPoint(11);
            const v8 = i6 != i7;
FuzzerInjectionPoint(12);
            const v9 = [536870912,4];
FuzzerInjectionPoint(13);
            try { v9.reduce(a2); } catch (e) {}
FuzzerInjectionPoint(14);
            return v8;
FuzzerInjectionPoint(15);
        })();

        i6++) {
FuzzerInjectionPoint(17);
        f0[121] = f0;
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    return f0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f1(f1);
FuzzerInjectionPoint(22);
const v17 = f1();
FuzzerInjectionPoint(23);
v17.e = v17;
FuzzerInjectionPoint(24);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(25);
f1();