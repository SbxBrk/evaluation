
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Map();
FuzzerInjectionPoint(2);
class C2 extends Map {

    constructor(a4) {
FuzzerInjectionPoint(4);
        BigInt64Array(v1);
FuzzerInjectionPoint(5);
        new Uint8Array();
FuzzerInjectionPoint(6);
    }

}
FuzzerInjectionPoint(8);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(9);
    try {
FuzzerInjectionPoint(10);
        new C2();
FuzzerInjectionPoint(11);
    } catch(e16) {
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    Uint8ClampedArray === arguments;
FuzzerInjectionPoint(14);
    try { Uint8ClampedArray.apply(Uint8ClampedArray, arguments); } catch (e) {}
FuzzerInjectionPoint(15);
    return v1;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const v19 = f9(f9, Map, Map);
FuzzerInjectionPoint(18);
f9(C2, v19, v19);
FuzzerInjectionPoint(19);
%OptimizeFunctionOnNextCall(f9);
FuzzerInjectionPoint(20);
f9();