
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = [536870912,4];
FuzzerInjectionPoint(3);
    v1.unshift();
FuzzerInjectionPoint(4);
    let v3 = v1[1];
FuzzerInjectionPoint(5);
    v3--;
FuzzerInjectionPoint(6);
    const v10 = {

        m(a6, a7, a8) {
FuzzerInjectionPoint(8);
            let v9 = %WasmArray();
FuzzerInjectionPoint(9);
            v9 = v3;
FuzzerInjectionPoint(10);
            return f0;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return f0;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f0();
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(18);
f0();