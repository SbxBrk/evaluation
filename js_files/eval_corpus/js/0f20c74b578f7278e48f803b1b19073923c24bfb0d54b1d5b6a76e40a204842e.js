
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v5 = new ArrayBuffer(1024, { maxByteLength: 1073741825 });
FuzzerInjectionPoint(2);
const v6 = new Uint8ClampedArray(v5);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(6);
        let v10 = v9--;
FuzzerInjectionPoint(7);
        v10--;
FuzzerInjectionPoint(8);
        v9++;
FuzzerInjectionPoint(9);
        Symbol.apply(v8, v6);
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    return v8;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);
f7();
FuzzerInjectionPoint(15);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(16);
f7();
FuzzerInjectionPoint(17);