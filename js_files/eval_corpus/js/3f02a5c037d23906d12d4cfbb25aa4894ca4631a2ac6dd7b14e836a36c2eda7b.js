
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v14 = {

        o(a5, a6) {
FuzzerInjectionPoint(4);
            const v9 = new Uint32Array(9);
FuzzerInjectionPoint(5);
            const v10 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
            for (let v11 = 0; v11 < 5; v11++) {
FuzzerInjectionPoint(7);
                v9[v10[v11]];
FuzzerInjectionPoint(8);
                break;
FuzzerInjectionPoint(9);
            }
FuzzerInjectionPoint(10);
            return this;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    return v14.o();
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
const v16 = f0.apply();
FuzzerInjectionPoint(16);
const v17 = f0(v16, f0, f0);
FuzzerInjectionPoint(17);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(18);
f0(v17, v16, v16);