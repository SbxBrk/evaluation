
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Uint8Array.numeric = 4294967295;
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    try { a4(497283906n); } catch (e) {}
FuzzerInjectionPoint(4);
    const v10 = ("undefined").constructor;
FuzzerInjectionPoint(5);
    v10.fromCharCode(undefined).concat(a5).localeCompare(a6, a5, Uint8Array);
FuzzerInjectionPoint(6);
    return v10;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
f3(f3, f3, f3);
FuzzerInjectionPoint(9);