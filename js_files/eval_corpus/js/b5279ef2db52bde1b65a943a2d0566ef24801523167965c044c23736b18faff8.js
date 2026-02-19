
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Uint32Array(9);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let i7 = 0, i8 = 10; i8; i8--) {
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(7);
        v2[v4[v14]];
FuzzerInjectionPoint(8);
        break;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return 9;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f3.call();
FuzzerInjectionPoint(13);
f3();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(15);
f3();
FuzzerInjectionPoint(16);