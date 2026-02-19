
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint32Array(9);
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let i8 = 0, i9 = 10; i9; i9--) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    for (let v15 = 0; v15 < 5; v15++) {
FuzzerInjectionPoint(7);
        v3[v5[v15]];
FuzzerInjectionPoint(8);
        break;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return v3;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4.call();
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);