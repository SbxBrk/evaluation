
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = Int32Array(Int32Array, Int32Array, Int32Array); } catch (e) {}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v6 = Array();
FuzzerInjectionPoint(5);
    v6[103] = -0.0;
FuzzerInjectionPoint(6);
    const v8 = v6[7];
FuzzerInjectionPoint(7);
    g = v8;
FuzzerInjectionPoint(8);
    try { new v1(103, ...v1, 103); } catch (e) {}
FuzzerInjectionPoint(9);
    switch (v6) {

        case -7407:
FuzzerInjectionPoint(11);
            const v11 = %WasmArray();
FuzzerInjectionPoint(12);
            break;
FuzzerInjectionPoint(13);
        case v8:
FuzzerInjectionPoint(14);
            break;
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    return v6;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
f3();
FuzzerInjectionPoint(19);
f3();
FuzzerInjectionPoint(20);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(21);
f3();