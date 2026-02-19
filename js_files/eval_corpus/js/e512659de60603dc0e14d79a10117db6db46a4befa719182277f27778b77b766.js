
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v2 = `
FuzzerInjectionPoint(3);
        const v3 = {};
FuzzerInjectionPoint(4);
        function f4(a5, a6) {
FuzzerInjectionPoint(5);
            return f4;
FuzzerInjectionPoint(6);
        }
FuzzerInjectionPoint(7);
        f4(v3, f1);
FuzzerInjectionPoint(8);
    `;
FuzzerInjectionPoint(9);
    eval(v2);
FuzzerInjectionPoint(10);
    return 65535n;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
f1();
FuzzerInjectionPoint(16);