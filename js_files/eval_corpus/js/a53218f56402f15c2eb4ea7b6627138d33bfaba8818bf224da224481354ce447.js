
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(3925);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = [536870912,4];
FuzzerInjectionPoint(4);
    let v5 = 512;
FuzzerInjectionPoint(5);
    const v6 = v5--;
FuzzerInjectionPoint(6);
    v6 >>> v6;
FuzzerInjectionPoint(7);
    v4[7];
FuzzerInjectionPoint(8);
    v2[3774];
FuzzerInjectionPoint(9);
    v2[3347];
FuzzerInjectionPoint(10);
    return f3;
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