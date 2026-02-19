
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    let v6 = 3690 >> [536870912,4];
FuzzerInjectionPoint(3);
    do {
FuzzerInjectionPoint(4);
        v6++;
FuzzerInjectionPoint(5);
    } while ((() => {
FuzzerInjectionPoint(6);
            const v9 = v6 < 5;
FuzzerInjectionPoint(7);
            v9 && v9;
FuzzerInjectionPoint(8);
            return v9;
FuzzerInjectionPoint(9);
        })())
FuzzerInjectionPoint(10);
    return v6;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f0(f0, f0, f0);
FuzzerInjectionPoint(13);
f0(v11, v11, v11);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);