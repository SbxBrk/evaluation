
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array.numeric = 4294967295;
FuzzerInjectionPoint(2);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(3);
    const v10 = ("undefined").constructor.fromCharCode(undefined).concat(a4);
FuzzerInjectionPoint(4);
    [-6,129,-6,-9007199254740992,-58283];
FuzzerInjectionPoint(5);
    v10.localeCompare(a5, a4, Uint8Array);
FuzzerInjectionPoint(6);
    return Uint8Array;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f2(f2, f2, f2);
FuzzerInjectionPoint(9);