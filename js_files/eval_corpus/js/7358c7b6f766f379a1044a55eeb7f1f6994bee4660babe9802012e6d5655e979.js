
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1000000.0;
FuzzerInjectionPoint(2);
const v1 = v0++;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    let v5 = v0 & 1073741824;
FuzzerInjectionPoint(5);
    const v7 = v5++ % v5;
FuzzerInjectionPoint(6);
    const v9 = {

        get f() {
FuzzerInjectionPoint(8);
            return v7;
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    return v9;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f2();
FuzzerInjectionPoint(14);
f2();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(16);
f2(v1);