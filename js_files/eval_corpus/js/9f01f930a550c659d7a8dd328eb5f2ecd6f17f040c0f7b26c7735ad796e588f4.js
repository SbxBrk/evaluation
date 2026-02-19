
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = {

        get e() {
FuzzerInjectionPoint(4);
            return this;
FuzzerInjectionPoint(5);
        },

    };
FuzzerInjectionPoint(7);
    const v7 = new SharedArrayBuffer(2162, { maxByteLength: 2162 });
FuzzerInjectionPoint(8);
    const v9 = new Int16Array(v7);
FuzzerInjectionPoint(9);
    v9[1027];
FuzzerInjectionPoint(10);
    return v2;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v11 = f0();
FuzzerInjectionPoint(13);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(14);
    v11.__proto__.hasOwnProperty();
FuzzerInjectionPoint(15);
    f0();
FuzzerInjectionPoint(16);
    return a13;
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v19 = f12();
FuzzerInjectionPoint(19);
f12();
FuzzerInjectionPoint(20);
%OptimizeFunctionOnNextCall(f12);
FuzzerInjectionPoint(21);
f12(f0, v19, v11);