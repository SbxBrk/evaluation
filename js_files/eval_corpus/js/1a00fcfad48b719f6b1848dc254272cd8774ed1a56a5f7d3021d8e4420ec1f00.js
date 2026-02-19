
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
1000000000.0 & 1000000000.0;
FuzzerInjectionPoint(2);
const v15 = new Uint8Array(10);
FuzzerInjectionPoint(3);
function f16(a17, a18) {
FuzzerInjectionPoint(4);
    a18++;
FuzzerInjectionPoint(5);
    ({ __proto__: v15, a: a18 })[0];
FuzzerInjectionPoint(6);
    return v15;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f16(1000000000.0, f16(1000000000.0, 64)).copyWithin(Uint8Array, 45603);
FuzzerInjectionPoint(9);