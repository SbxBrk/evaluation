
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [536870912,4];
FuzzerInjectionPoint(2);
const v3 = v2 + v2;
FuzzerInjectionPoint(3);
function f4(a5, a6) {
FuzzerInjectionPoint(4);
    const v7 = {};
FuzzerInjectionPoint(5);
    try { v7(); } catch (e) {}
FuzzerInjectionPoint(6);
    3.416768531197299 + v3;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v11 = new Uint8Array(152);
FuzzerInjectionPoint(9);
v11.find(f4);
FuzzerInjectionPoint(10);