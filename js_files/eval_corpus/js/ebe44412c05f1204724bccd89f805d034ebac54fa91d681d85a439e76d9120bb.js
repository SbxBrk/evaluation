
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 1000000.0;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        const v4 = v3 * v3;
FuzzerInjectionPoint(6);
        if (v2 >= v0) {
FuzzerInjectionPoint(7);
            v0 = v4;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return f1;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v6 = f1();
FuzzerInjectionPoint(13);
v6();
FuzzerInjectionPoint(14);
%OptimizeMaglevOnNextCall(f1);
FuzzerInjectionPoint(15);
v6();
FuzzerInjectionPoint(16);