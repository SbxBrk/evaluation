
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = -1000000.0;
FuzzerInjectionPoint(2);
const v1 = v0++;
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    let v5 = v0 + 1073741824;
FuzzerInjectionPoint(5);
    const v6 = v5++;
FuzzerInjectionPoint(6);
    [0.9600507151686691,NaN,NaN,-302.82465848263416,0.0,1000000000.0,8.072358912471009e+306];
FuzzerInjectionPoint(7);
    const v8 = v6 % v5;
FuzzerInjectionPoint(8);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    const v11 = {

        get f() {
FuzzerInjectionPoint(12);
            return v8;
FuzzerInjectionPoint(13);
        },

    };
FuzzerInjectionPoint(15);
    return f2;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
f2(f2(v1));
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(19);
f2();