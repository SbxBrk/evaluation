
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v6 = Array(a4);
FuzzerInjectionPoint(3);
    v6.unshift(1);
FuzzerInjectionPoint(4);
    v6.unshift(a4);
FuzzerInjectionPoint(5);
    return -0.0;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
let v10 = f1();
FuzzerInjectionPoint(8);
v10++;
FuzzerInjectionPoint(9);
f1(f1, f1, v10);
FuzzerInjectionPoint(10);