
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = "NFKC";
FuzzerInjectionPoint(3);
    `MAX_SAFE_INTEGER${v2}boolean`;
FuzzerInjectionPoint(4);
    const v6 = {

        [127](a5) {
FuzzerInjectionPoint(6);
            v2 &= v2;
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return f1;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
f1.apply();
FuzzerInjectionPoint(12);
f1();
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(14);
f1();