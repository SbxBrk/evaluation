
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(4, { maxByteLength: 3679757271 });
FuzzerInjectionPoint(2);
const v6 = new Uint16Array(v4);
FuzzerInjectionPoint(3);
function f7(a8) {
FuzzerInjectionPoint(4);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(5);
        v6[1024] = v9;
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    %OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(8);
    return Uint16Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
f7();
FuzzerInjectionPoint(11);
f7(SharedArrayBuffer);
FuzzerInjectionPoint(12);
f7();
FuzzerInjectionPoint(13);