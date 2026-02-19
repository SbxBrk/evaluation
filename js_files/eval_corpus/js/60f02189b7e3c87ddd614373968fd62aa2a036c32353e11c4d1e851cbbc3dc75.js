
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
        let v5 = 0;
FuzzerInjectionPoint(6);
        do {
FuzzerInjectionPoint(7);
            v5++;
FuzzerInjectionPoint(8);
        } while ((() => {
FuzzerInjectionPoint(9);
                const v7 = v5 < v4;
FuzzerInjectionPoint(10);
                v7 - v7;
FuzzerInjectionPoint(11);
                return v7;
FuzzerInjectionPoint(12);
            })())
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v10 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(15);
    v10[1] = v1;
FuzzerInjectionPoint(16);
    return Math;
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
FuzzerInjectionPoint(22);