
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v1 = {};
FuzzerInjectionPoint(3);
    try {
FuzzerInjectionPoint(4);
        v1.o(f0, v1);
FuzzerInjectionPoint(5);
        [1073741824,-536870912];
FuzzerInjectionPoint(6);
    } catch(e4) {
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    return Math.asinh(Float32Array);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
class C8 extends f0 {

}
FuzzerInjectionPoint(12);
f0();
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(15);
new C8();