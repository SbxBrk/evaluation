
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5, a6) {
FuzzerInjectionPoint(2);
    return { ..."bigint", __proto__: f2 };
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v10 = new Proxy(Float32Array, { ownKeys: f2 });
FuzzerInjectionPoint(5);
try {
FuzzerInjectionPoint(6);
    for (const v11 in v10) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
} catch(e12) {
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);