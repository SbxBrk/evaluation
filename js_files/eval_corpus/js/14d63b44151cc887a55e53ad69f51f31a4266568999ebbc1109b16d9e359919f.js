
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
    const v7 = v6 >>> v6;
FuzzerInjectionPoint(7);
    v7 | v7;
FuzzerInjectionPoint(8);
    v4[7];
FuzzerInjectionPoint(9);
    v2[3774];
FuzzerInjectionPoint(10);
    v2[3347];
FuzzerInjectionPoint(11);
    return 3925;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
f3();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);