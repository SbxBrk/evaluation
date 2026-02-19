
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = NaN;
FuzzerInjectionPoint(2);
v0--;
FuzzerInjectionPoint(3);
function f2() {
FuzzerInjectionPoint(4);
    for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(5);
        if (v3 >= v0) {
FuzzerInjectionPoint(6);
            v0 = v3;
FuzzerInjectionPoint(7);
            function f5(a6, a7) {
FuzzerInjectionPoint(8);
                return f5;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
        }
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
    return f2;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v8 = f2();
FuzzerInjectionPoint(15);
v8();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(17);
v8();
FuzzerInjectionPoint(18);