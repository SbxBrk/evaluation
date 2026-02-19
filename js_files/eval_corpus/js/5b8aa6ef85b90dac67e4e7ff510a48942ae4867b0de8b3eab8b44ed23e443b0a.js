
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [8,-27644];
FuzzerInjectionPoint(2);
function f2(a3, a4) {
FuzzerInjectionPoint(3);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(4);
        const v7 = ("55855").repeat(v6);
FuzzerInjectionPoint(5);
        v7.slice(v7);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return a4 >>> a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(10);
    return v1.reduceRight(f2) / 64;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v16 = f10(f10, f10, f2);
FuzzerInjectionPoint(13);
f10(v16, v1, v16);
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(15);
f10();
FuzzerInjectionPoint(16);