
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = 9007199254740992n * 9007199254740992n;
FuzzerInjectionPoint(2);
let v3 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(3);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(4);
    let v8;
FuzzerInjectionPoint(5);
    try { v8 = a6(v2, v2, -61658); } catch (e) {}
FuzzerInjectionPoint(6);
    const v9 = a7.constructor;
FuzzerInjectionPoint(7);
    try { v9(a6); } catch (e) {}
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f4(f4, f4, v3);
FuzzerInjectionPoint(11);