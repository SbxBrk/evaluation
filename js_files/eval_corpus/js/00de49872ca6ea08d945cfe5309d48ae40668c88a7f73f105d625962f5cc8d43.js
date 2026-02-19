
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-54058,16,128,49552,32555,-2147483647,8,536870912,2];
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = [-1,-1];
FuzzerInjectionPoint(5);
const v6 = Reflect.construct(f3, v5, Float32Array);
FuzzerInjectionPoint(6);
try { v5.fill(v2, -1, v6); } catch (e) {}
FuzzerInjectionPoint(7);