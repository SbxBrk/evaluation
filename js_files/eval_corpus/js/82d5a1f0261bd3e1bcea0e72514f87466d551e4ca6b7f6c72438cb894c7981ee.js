
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-9007199254740990,-1990412402,-38137,-58427,1951255205,22548,-2147483647,9007199254740992,6,-9333];
FuzzerInjectionPoint(2);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(3);
    const v9 = new Uint32Array();
FuzzerInjectionPoint(4);
    const v11 = new Int8Array(a5);
FuzzerInjectionPoint(5);
    Reflect.set(a5, 57212);
FuzzerInjectionPoint(6);
    const v14 = [];
FuzzerInjectionPoint(7);
    Reflect.apply(v9.sort, v11, v14);
FuzzerInjectionPoint(8);
    try { a7(v3); } catch (e) {}
FuzzerInjectionPoint(9);
    return a7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
const v18 = f4(f4, f4, f4);
FuzzerInjectionPoint(12);
v18(Uint8ClampedArray, 50726, v18);
FuzzerInjectionPoint(13);