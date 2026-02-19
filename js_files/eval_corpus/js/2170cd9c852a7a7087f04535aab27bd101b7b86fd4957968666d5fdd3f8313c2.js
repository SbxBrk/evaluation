
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
let v4 = new Int32Array([f0]);
FuzzerInjectionPoint(5);
v4 += 257;
FuzzerInjectionPoint(6);
try { JSON.parse(v4); } catch (e) {}
FuzzerInjectionPoint(7);