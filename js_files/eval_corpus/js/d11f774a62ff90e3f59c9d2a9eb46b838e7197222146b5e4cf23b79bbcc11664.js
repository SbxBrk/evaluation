
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Float64Array.BYTES_PER_ELEMENT;
FuzzerInjectionPoint(2);
const v2 = [-2.0,0.06486430644501728];
FuzzerInjectionPoint(3);
v2[3] = v1;
FuzzerInjectionPoint(4);
function f3() {
FuzzerInjectionPoint(5);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(6);
        const v5 = v2[v4];
FuzzerInjectionPoint(7);
        v5 > v5;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    v2.valueOf = f3;
FuzzerInjectionPoint(10);
    return Float64Array;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);