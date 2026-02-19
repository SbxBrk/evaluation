
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    `MAX_SAFE_INTEGER${"NFKC"}boolean${1}9m`;
FuzzerInjectionPoint(3);
    const v6 = {};
FuzzerInjectionPoint(4);
    const t3 = {};
FuzzerInjectionPoint(5);
    t3.e = 0;
FuzzerInjectionPoint(6);
    for (let v9 = 0; v9 < 250; v9++) {
FuzzerInjectionPoint(7);
        function f10() {
FuzzerInjectionPoint(8);
            return 1;
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
        f10();
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1.apply();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();
FuzzerInjectionPoint(17);