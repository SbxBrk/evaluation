
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1000000.0;
FuzzerInjectionPoint(2);
const v1 = v0++;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    let v5 = v0 >>> 1073741824;
FuzzerInjectionPoint(5);
    const v6 = v5++;
FuzzerInjectionPoint(6);
    new Float32Array();
FuzzerInjectionPoint(7);
    const v9 = v6 % v5;
FuzzerInjectionPoint(8);
    const v11 = {

        get f() {
FuzzerInjectionPoint(10);
            return v9;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f2();
FuzzerInjectionPoint(16);
f2(v0);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(18);
f2();