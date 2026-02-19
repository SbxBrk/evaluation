
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
new C0();
FuzzerInjectionPoint(4);
new C0();
FuzzerInjectionPoint(5);
function f4() {
FuzzerInjectionPoint(6);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    for (let v6 = 0; v6 < 5; v6++) {
FuzzerInjectionPoint(8);
        function f7() {
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    v5.at(...v5, ...v5, ...v5, ...v5, v5, ...v5);
FuzzerInjectionPoint(12);
    const v9 = %WasmArray();
FuzzerInjectionPoint(13);
    function f10(a11, a12, a13) {
FuzzerInjectionPoint(14);
        v5 instanceof Int8Array;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f10();
FuzzerInjectionPoint(17);
    return v5;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f4();
FuzzerInjectionPoint(20);
f4();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(22);
f4();