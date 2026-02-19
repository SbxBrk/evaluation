
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = Map(Map); } catch (e) {}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    const v5 = {};
FuzzerInjectionPoint(5);
    v1 = a3;
FuzzerInjectionPoint(6);
    const v7 = ("replace")[2147483647];
FuzzerInjectionPoint(7);
    try { v5(v7, Map, v7); } catch (e) {}
FuzzerInjectionPoint(8);
    return v7;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v11 = new Uint8Array(255);
FuzzerInjectionPoint(11);
v11.find(f2);
FuzzerInjectionPoint(12);