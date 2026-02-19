
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [8,1024,23499,268435441,268435439,54851];
FuzzerInjectionPoint(2);
new Int32Array();
FuzzerInjectionPoint(3);
class C10 {

    static #b;

}
FuzzerInjectionPoint(6);
122 >> 122;
FuzzerInjectionPoint(7);
function f22() {
FuzzerInjectionPoint(8);
    const v23 = {};

    const v24 = v23.valueOf(v23, v0);
FuzzerInjectionPoint(10);
    try { v24.entries(); } catch (e) {}
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
for (let v26 = 0; v26 < 100; v26++) {
FuzzerInjectionPoint(13);
    f22();
FuzzerInjectionPoint(14);
}