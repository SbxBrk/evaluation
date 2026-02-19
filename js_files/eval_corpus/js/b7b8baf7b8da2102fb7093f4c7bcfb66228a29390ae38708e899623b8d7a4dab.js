
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    let v2;
FuzzerInjectionPoint(3);
    try { v2 = Uint8ClampedArray.take(Uint8ClampedArray, Uint8ClampedArray, f0, Uint8ClampedArray, f0); } catch (e) {}
FuzzerInjectionPoint(4);
    %OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(5);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(6);
        let v4 = v3++;
FuzzerInjectionPoint(7);
        --v4;
FuzzerInjectionPoint(8);
        Math.ceil(v4 / 10);
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f10(a11, a12) {
FuzzerInjectionPoint(13);
    const v14 = ({ get: f0 }).get;
FuzzerInjectionPoint(14);
    return v14(a11, v14, a12, f0);
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v16 = f10(f0, f0);
FuzzerInjectionPoint(17);
f10(v16, v16);
FuzzerInjectionPoint(18);
f0();
FuzzerInjectionPoint(19);