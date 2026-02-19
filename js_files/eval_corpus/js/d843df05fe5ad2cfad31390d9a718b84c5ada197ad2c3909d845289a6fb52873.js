
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[44036,-9223372036854775807,756158249,65537,7,1073741823,-9223372036854775807];
FuzzerInjectionPoint(2);
let v4;
FuzzerInjectionPoint(3);
try { v4 = Math.sign(Math); } catch (e) {}
FuzzerInjectionPoint(4);
function f6() {
FuzzerInjectionPoint(5);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(6);
        0 < v7;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v11 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(9);
    v11[1] = v4;
FuzzerInjectionPoint(10);
    return v11;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f6();
FuzzerInjectionPoint(13);
f6();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(15);
f6();
FuzzerInjectionPoint(16);