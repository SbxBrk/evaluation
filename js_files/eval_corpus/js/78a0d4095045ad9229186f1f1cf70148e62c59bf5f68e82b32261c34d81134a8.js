
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Float32Array();
FuzzerInjectionPoint(2);
Float32Array[11] = Float32Array;
FuzzerInjectionPoint(3);
let v7 = 3;
FuzzerInjectionPoint(4);
v7--;
FuzzerInjectionPoint(5);
class C9 {

}
FuzzerInjectionPoint(7);
function f11() {
FuzzerInjectionPoint(8);
    function f12(a13) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v17 = f12 * 23588;
FuzzerInjectionPoint(11);
    Math.cbrt();
FuzzerInjectionPoint(12);
    return v17 ** v17;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f11();
FuzzerInjectionPoint(15);
f11();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(17);
f11();
FuzzerInjectionPoint(18);
new Int8Array(49);
FuzzerInjectionPoint(19);
/9a*b|c/msg;
FuzzerInjectionPoint(20);
/a{1,2}?/mvgiy;
FuzzerInjectionPoint(21);
/[(?:ab)|cde]/di;
FuzzerInjectionPoint(22);
function f28() {
FuzzerInjectionPoint(23);
    return f28;
FuzzerInjectionPoint(24);
}