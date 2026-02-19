
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2) {
FuzzerInjectionPoint(2);
    const v3 = [65536];
FuzzerInjectionPoint(3);
    function f4() {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    v3.valueOf = f4;
FuzzerInjectionPoint(6);
    const v5 = v3 < "function";
FuzzerInjectionPoint(7);
    (v5 ? v3 : "function").pop(v3, "function", v5);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v8 = [-58284,14,-1073741824,7947,-1,255];
FuzzerInjectionPoint(10);
try { v8.toSorted(f1); } catch (e) {}
FuzzerInjectionPoint(11);