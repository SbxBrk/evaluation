
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-984974734,9007199254740990,38894,-1256068719,943419048,-47051,15,1588528463,6,-31135];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return eval;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1.constructor = f2;
FuzzerInjectionPoint(6);
const v6 = new Uint8ClampedArray(1254);
FuzzerInjectionPoint(7);
for (const v7 of v6) {
FuzzerInjectionPoint(8);
    const t7 = v1.constructor;
FuzzerInjectionPoint(9);
    const v9 = t7(v1);
FuzzerInjectionPoint(10);
    try { v9.apply(v7, BigInt64Array); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);