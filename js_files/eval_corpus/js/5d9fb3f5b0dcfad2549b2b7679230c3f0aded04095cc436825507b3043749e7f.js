
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [-268435456,12,268435439,14141,19968442,64,56122303,7];
FuzzerInjectionPoint(4);
    v2[10];
FuzzerInjectionPoint(5);
    const v4 = %WasmArray();
FuzzerInjectionPoint(6);
    for (let v5 = 0; v5 < 5; v5++) {
FuzzerInjectionPoint(7);
        v2[v5];
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f1();
FuzzerInjectionPoint(11);
f1();
FuzzerInjectionPoint(12);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(13);
f1();
FuzzerInjectionPoint(14);