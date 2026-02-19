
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
            i7--;
FuzzerInjectionPoint(12);
            const v9 = i6 != i7;
FuzzerInjectionPoint(13);
            const v10 = [536870912,4];
FuzzerInjectionPoint(14);
            try { v10.reduce(a2); } catch (e) {}
FuzzerInjectionPoint(15);
            return v9;
FuzzerInjectionPoint(16);
        })();

        i6++) {
FuzzerInjectionPoint(18);
        f0[121] = f0;
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    return f0;
FuzzerInjectionPoint(21);
}
FuzzerInjectionPoint(22);
f1(f0);
FuzzerInjectionPoint(23);
const v18 = f1();
FuzzerInjectionPoint(24);
v18.e = v18;
FuzzerInjectionPoint(25);
%OptimizeFunctionOnNextCall(f1);
FuzzerInjectionPoint(26);
f1(f0);