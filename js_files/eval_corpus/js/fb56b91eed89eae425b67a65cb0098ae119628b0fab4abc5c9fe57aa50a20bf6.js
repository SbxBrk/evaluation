
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int32Array(4, 4, 4);
FuzzerInjectionPoint(2);
function f3(a4, a5, a6) {
FuzzerInjectionPoint(3);
    const v7 = a5?.constructor;
FuzzerInjectionPoint(4);
    try { v7.bind(); } catch (e) {}
FuzzerInjectionPoint(5);
    let v9 = 9;
FuzzerInjectionPoint(6);
    v9--;
FuzzerInjectionPoint(7);
    const v12 = {

        valueOf() {
FuzzerInjectionPoint(9);
            return v9;
FuzzerInjectionPoint(10);
        },

    };
FuzzerInjectionPoint(12);
    return v12;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v13 = f3(4, f3);
FuzzerInjectionPoint(15);
const v14 = f3(v2, v2);
FuzzerInjectionPoint(16);
%OptimizeFunctionOnNextCall(f3);
FuzzerInjectionPoint(17);
f3(Int32Array, v14, v13);