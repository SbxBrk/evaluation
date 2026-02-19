
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 8;
FuzzerInjectionPoint(2);
let v3 = 1e-15;
FuzzerInjectionPoint(3);
let v4 = 195974470;
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    ({"b":v4,"d":v3,"length":v0,...Uint32Array} = "m");
FuzzerInjectionPoint(6);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return f5;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f5();
FuzzerInjectionPoint(11);
%OptimizeMaglevOnNextCall(f5());
FuzzerInjectionPoint(12);
f5();
FuzzerInjectionPoint(13);