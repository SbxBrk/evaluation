
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    const v3 = new Uint8Array(2371);
FuzzerInjectionPoint(3);
    let v4 = v3[741];
FuzzerInjectionPoint(4);
    v4 + v4;
FuzzerInjectionPoint(5);
    class C7 {

        constructor(a9, a10) {
FuzzerInjectionPoint(7);
            super["4294967296"] = a9;
FuzzerInjectionPoint(8);
        }

    }
FuzzerInjectionPoint(10);
    v4--;
FuzzerInjectionPoint(11);
    return f1;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);
f1();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(16);
f1();