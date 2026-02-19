
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Uint8Array();
FuzzerInjectionPoint(2);
function f6() {
FuzzerInjectionPoint(3);
    const v7 = [11,-46062,11,8402];
FuzzerInjectionPoint(4);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(5);
        let v9 = v7[v8];
FuzzerInjectionPoint(6);
        v9++;
FuzzerInjectionPoint(7);
        v7[128] -= v7;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f6();
FuzzerInjectionPoint(11);
let v12 = f6();
FuzzerInjectionPoint(12);
v12--;
FuzzerInjectionPoint(13);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(14);
f6();
FuzzerInjectionPoint(15);