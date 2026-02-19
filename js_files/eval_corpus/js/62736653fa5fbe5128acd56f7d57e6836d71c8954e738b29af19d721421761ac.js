
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Symbol.toPrimitive;
FuzzerInjectionPoint(2);
const v2 = [-984974734,9007199254740990,38894,-1256068719,943419048,-47051,15,1588528463,6,-31135];
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    for (const v4 in v1) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return Symbol;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v2.constructor = f3;
FuzzerInjectionPoint(9);
const v7 = new Uint8ClampedArray(1254);
FuzzerInjectionPoint(10);
for (const v8 of v7) {
FuzzerInjectionPoint(11);
    const t10 = v2.constructor;
FuzzerInjectionPoint(12);
    new t10();
FuzzerInjectionPoint(13);
    function F11(a13, a14, a15) {
FuzzerInjectionPoint(14);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);