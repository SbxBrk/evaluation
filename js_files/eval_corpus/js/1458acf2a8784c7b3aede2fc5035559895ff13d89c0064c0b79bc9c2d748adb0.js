
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    return a1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    let v4 = "NFKC";
FuzzerInjectionPoint(6);
    const v5 = `MAX_SAFE_INTEGER${v4}boolean`;
FuzzerInjectionPoint(7);
    const v9 = {

        [127](a7) {
FuzzerInjectionPoint(9);
            const v8 = %WasmArray();
FuzzerInjectionPoint(10);
            Object.defineProperty(v5, v8, { writable: true, set: f0 });
FuzzerInjectionPoint(11);
            v4 &= v4;
FuzzerInjectionPoint(12);
        },

    };
FuzzerInjectionPoint(14);
    return v9;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f3.apply(f0, f3, 127, f3);
FuzzerInjectionPoint(17);
f3();
FuzzerInjectionPoint(18);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(19);
f3();