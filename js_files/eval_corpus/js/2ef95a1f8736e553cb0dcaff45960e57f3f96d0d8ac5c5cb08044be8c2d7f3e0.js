
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = { maxByteLength: 1073741824 };
FuzzerInjectionPoint(2);
const v4 = new ArrayBuffer(6, v2);
FuzzerInjectionPoint(3);
const v6 = new DataView(v4);
FuzzerInjectionPoint(4);
function f7(a8, a9, a10) {
FuzzerInjectionPoint(5);
    class C11 {

    }
FuzzerInjectionPoint(7);
    const v13 = Math.log10(a8);
FuzzerInjectionPoint(8);
    function f14(a15, a16, a17) {
FuzzerInjectionPoint(9);
        return a15;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    const v20 = {

        value: v6,

        [Symbol]() {
FuzzerInjectionPoint(14);
        },

    };
FuzzerInjectionPoint(16);
    f14(f14, C11, v13);
FuzzerInjectionPoint(17);
    return v4;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f7(ArrayBuffer, 6, v2);
FuzzerInjectionPoint(20);
const v23 = f7();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f7);
FuzzerInjectionPoint(22);
f7(v4, v23, v4);