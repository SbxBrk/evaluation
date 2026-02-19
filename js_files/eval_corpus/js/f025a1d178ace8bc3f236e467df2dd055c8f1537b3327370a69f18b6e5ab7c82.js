
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4, a5) {
FuzzerInjectionPoint(2);
    const v6 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(3);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(4);
        SharedArrayBuffer.__proto__ = v6;
FuzzerInjectionPoint(5);
        v6.push(Uint16Array, Uint16Array);
FuzzerInjectionPoint(6);
    }
FuzzerInjectionPoint(7);
    return SharedArrayBuffer;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
f2();
FuzzerInjectionPoint(10);
const v10 = f2();
FuzzerInjectionPoint(11);
const v11 = f2();
FuzzerInjectionPoint(12);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(13);
f2(v10, v11, v11);
FuzzerInjectionPoint(14);