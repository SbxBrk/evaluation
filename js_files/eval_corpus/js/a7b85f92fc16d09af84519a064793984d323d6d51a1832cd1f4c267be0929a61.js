
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v4 = (f0 >= Int32Array).__proto__;
FuzzerInjectionPoint(5);
try { v4(Int32Array, Int32Array, Int32Array, 4096, ...v4); } catch (e) {}
FuzzerInjectionPoint(6);