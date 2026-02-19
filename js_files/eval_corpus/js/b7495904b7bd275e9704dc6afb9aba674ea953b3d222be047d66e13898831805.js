
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v1;
FuzzerInjectionPoint(2);
try { v1 = Math.sign(); } catch (e) {}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        let v5 = 5;
FuzzerInjectionPoint(6);
        v5--;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    const v8 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(9);
    v8[1] = v1;
FuzzerInjectionPoint(10);
    return /(aT)/mudgiy;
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