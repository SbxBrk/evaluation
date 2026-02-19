
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v6 = new Uint8Array(10);
FuzzerInjectionPoint(2);
function f7(a8, a9) {
FuzzerInjectionPoint(3);
    const v10 = { h: a8, __proto__: v6, a: a9, f: Uint8Array };
FuzzerInjectionPoint(4);
    v10[6] = v10;
FuzzerInjectionPoint(5);
    return v6;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f7(1000000000.0, 64);
FuzzerInjectionPoint(8);
f7(4.2639329202060985);
FuzzerInjectionPoint(9);
f7(v6, f7);
FuzzerInjectionPoint(10);
([-865879.4747004735]).fill.call(4294967296).toExponential(Uint16Array);
FuzzerInjectionPoint(11);