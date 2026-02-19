
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-984974734,9007199254740990,38894,-1256068719,943419048,-47051,15,1588528463,6,-31135];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    `source${-4294967296}isExtensible${eval}number`;
FuzzerInjectionPoint(4);
    return eval;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
v0.constructor = f1;
FuzzerInjectionPoint(7);
const v7 = new Uint8ClampedArray(1254);
FuzzerInjectionPoint(8);
for (const v8 of v7) {
FuzzerInjectionPoint(9);
    const t8 = v0.constructor;
FuzzerInjectionPoint(10);
    t8();
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);