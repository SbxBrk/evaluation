
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new ArrayBuffer(6, { maxByteLength: 1073741824 });
FuzzerInjectionPoint(2);
const v6 = new DataView(v4);
FuzzerInjectionPoint(3);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(4);
    const v15 = {

        value: v6,

        n(a12, a13) {
FuzzerInjectionPoint(7);
            return a13;
FuzzerInjectionPoint(8);
        },

        valueOf() {
FuzzerInjectionPoint(10);
            return this;
FuzzerInjectionPoint(11);
        },

    };
FuzzerInjectionPoint(13);
    v15.value;
FuzzerInjectionPoint(14);
    return f7;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v17 = f7();
FuzzerInjectionPoint(17);
f7();
FuzzerInjectionPoint(18);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(19);
f7(v6, v17, v17);