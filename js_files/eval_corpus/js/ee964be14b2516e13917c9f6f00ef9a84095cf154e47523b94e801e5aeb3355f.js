
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(2);
    const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(4);
        SharedArrayBuffer.__proto__ = v8;
FuzzerInjectionPoint(5);
        v8.push(Uint16Array, Uint16Array, undefined, undefined, Int8Array);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return v8;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f4(f4, undefined, Int8Array);
FuzzerInjectionPoint(10);
f4();
FuzzerInjectionPoint(11);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);