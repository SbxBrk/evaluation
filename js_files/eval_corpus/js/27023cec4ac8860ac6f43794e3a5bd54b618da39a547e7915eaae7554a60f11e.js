
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1000000.0;
FuzzerInjectionPoint(2);
const v1 = v0++;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    const v6 = (v0 & 1073741824) % v1;
FuzzerInjectionPoint(5);
    const v8 = {

        get f() {
FuzzerInjectionPoint(7);
            return v6;
FuzzerInjectionPoint(8);
        },

    };
FuzzerInjectionPoint(10);
    return v8;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f2(f2(f2));
FuzzerInjectionPoint(13);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(14);
f2(v0);