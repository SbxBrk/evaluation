
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [];
FuzzerInjectionPoint(2);
const v2 = new Int8Array();
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    let v7;
FuzzerInjectionPoint(5);
    try { v7 = v0(2); } catch (e) {}
FuzzerInjectionPoint(6);
    v2.byteOffset %= 2;
FuzzerInjectionPoint(7);
    return v7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v10 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v10.reduce(f4);
FuzzerInjectionPoint(11);