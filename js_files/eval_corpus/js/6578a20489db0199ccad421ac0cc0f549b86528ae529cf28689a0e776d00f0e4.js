
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    let v2 = "NFKC";
FuzzerInjectionPoint(3);
    v2.toLocaleLowerCase(127, v2, f1);
FuzzerInjectionPoint(4);
    v2 == v2;
FuzzerInjectionPoint(5);
    `MAX_SAFE_INTEGER${v2}boolean`;
FuzzerInjectionPoint(6);
    const v8 = {

        [127](a7) {
FuzzerInjectionPoint(8);
            v2 &= v2;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const t12 = f1();
FuzzerInjectionPoint(14);
t12();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();