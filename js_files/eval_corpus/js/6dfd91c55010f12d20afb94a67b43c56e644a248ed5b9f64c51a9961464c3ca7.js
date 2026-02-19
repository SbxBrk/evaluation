
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint8ClampedArray(32);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    const v6 = v5?.copyWithin;
FuzzerInjectionPoint(7);
    try { v6(32, 32); } catch (e) {}
FuzzerInjectionPoint(8);
    const v8 = v5 >>> v5;
FuzzerInjectionPoint(9);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(10);
        v2[v8] = v9;
FuzzerInjectionPoint(11);
        class C10 {

        }
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);
f3();
FuzzerInjectionPoint(17);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(18);
f3();