
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [8,-27644];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(4);
        const v6 = ("55855").repeat();
FuzzerInjectionPoint(5);
        v6.slice(v6);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a3 >>> a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(10);
    const v13 = v0.reduceRight(f1);
FuzzerInjectionPoint(11);
    v13 / v13;
FuzzerInjectionPoint(12);
    return a11;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f9(f1, v0, f1);
FuzzerInjectionPoint(15);
f9(f9, f1, f1);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(17);
f9(f1, f1, f1);
FuzzerInjectionPoint(18);