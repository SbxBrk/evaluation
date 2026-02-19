
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-9007199254740990,-1990412402,-38137,-58427,1951255205,22548,-2147483647,9007199254740992,6,-9333];
FuzzerInjectionPoint(2);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(3);
    const v6 = new Uint32Array();
FuzzerInjectionPoint(4);
    const v8 = new Int8Array(a2);
FuzzerInjectionPoint(5);
    const v10 = [];
FuzzerInjectionPoint(6);
    Reflect.apply(v6.sort, v8, v10);
FuzzerInjectionPoint(7);
    try { a4(v0); } catch (e) {}
FuzzerInjectionPoint(8);
    return a4;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1(f1, f1, f1);
FuzzerInjectionPoint(11);