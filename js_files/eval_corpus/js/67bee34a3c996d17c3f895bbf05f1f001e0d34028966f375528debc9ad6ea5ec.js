
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Float32Array {

}
FuzzerInjectionPoint(3);
gc();
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    const v7 = v6.keys();
FuzzerInjectionPoint(7);
    v7[0] = v7;
FuzzerInjectionPoint(8);
    for (let v8 = 0; v8 < 5; v8++) {
FuzzerInjectionPoint(9);
        v8 >> v8;
FuzzerInjectionPoint(10);
        const v10 = [v6];
FuzzerInjectionPoint(11);
        v7[0];
FuzzerInjectionPoint(12);
        v10[0];
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    const v15 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(15);
    v15[0] = 1024;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f5();
FuzzerInjectionPoint(18);
f5();
FuzzerInjectionPoint(19);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(20);
f5();