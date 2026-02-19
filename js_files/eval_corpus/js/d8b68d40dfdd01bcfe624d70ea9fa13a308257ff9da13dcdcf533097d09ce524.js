
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    let v4 = 0;
FuzzerInjectionPoint(3);
    do {
FuzzerInjectionPoint(4);
        ("n")[5];
FuzzerInjectionPoint(5);
        v4++;
FuzzerInjectionPoint(6);
    } while ((() => {
FuzzerInjectionPoint(7);
            let v7 = 6;
FuzzerInjectionPoint(8);
            v7--;
FuzzerInjectionPoint(9);
            return v4 < v7;
FuzzerInjectionPoint(10);
        })())
FuzzerInjectionPoint(11);
    return "n";
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = f1(f1, "n");
FuzzerInjectionPoint(14);
f1(f1, v10);
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1(v10, "n");
FuzzerInjectionPoint(17);