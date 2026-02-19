
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    const v2 = new BigUint64Array();
FuzzerInjectionPoint(3);
    return v2[855];
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f0();
FuzzerInjectionPoint(6);
const v5 = f0();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f0);
FuzzerInjectionPoint(8);
const v6 = f0();
FuzzerInjectionPoint(9);
const v8 = new Uint16Array(v5, Uint16Array);
FuzzerInjectionPoint(10);
const v9 = v8.indexOf();
FuzzerInjectionPoint(11);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(12);
    const v14 = a11 ?? a11;
FuzzerInjectionPoint(13);
    v14 != v14;
FuzzerInjectionPoint(14);
    a11 ?? a11;
FuzzerInjectionPoint(15);
    const v20 = {

        [a11](a18, a19) {
FuzzerInjectionPoint(17);
        },

    };
FuzzerInjectionPoint(19);
    return f0;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f10(v6, v5, f10(v9));
FuzzerInjectionPoint(22);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(23);
f10(f0, Uint16Array, v9);