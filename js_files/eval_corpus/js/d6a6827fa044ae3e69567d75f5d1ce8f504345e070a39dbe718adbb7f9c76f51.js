
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
Float32Array[11] = Float32Array;
FuzzerInjectionPoint(2);
let v4 = 3;
FuzzerInjectionPoint(3);
v4--;
FuzzerInjectionPoint(4);
class C6 {

}
FuzzerInjectionPoint(6);
function f8() {
FuzzerInjectionPoint(7);
    function f9(a10) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v14 = f9 * 23588;
FuzzerInjectionPoint(10);
    Math.cbrt(23588);
FuzzerInjectionPoint(11);
    return v14 ** v14;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f8();
FuzzerInjectionPoint(14);
f8();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(16);
f8();
FuzzerInjectionPoint(17);
new C6(v4);