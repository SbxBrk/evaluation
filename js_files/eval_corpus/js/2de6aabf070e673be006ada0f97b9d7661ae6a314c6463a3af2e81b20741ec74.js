
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
const v3 = new Float32Array(16);
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    const v7 = new Int32Array(1024);
FuzzerInjectionPoint(6);
    function f8(a9) {
FuzzerInjectionPoint(7);
        [536870912,4];
FuzzerInjectionPoint(8);
        const v11 = v3[3];
FuzzerInjectionPoint(9);
        v7[8] &= v11;
FuzzerInjectionPoint(10);
        return v11;
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    f8();
FuzzerInjectionPoint(13);
    f8();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);
f4();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(18);
f4();