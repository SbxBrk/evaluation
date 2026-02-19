
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4, a5) {
FuzzerInjectionPoint(2);
    return { __proto__: f1 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v9 = new Proxy(Float32Array, { ownKeys: f1 });
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
    for (const v10 in v9) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
} catch(e11) {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);