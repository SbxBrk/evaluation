
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = %WasmArray();
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    function f4(a5, a6, a7) {
FuzzerInjectionPoint(6);
        return f4;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(9);
        C2 = -2147483648;
FuzzerInjectionPoint(10);
        v1[f4];
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return -2147483648;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(17);
f3();