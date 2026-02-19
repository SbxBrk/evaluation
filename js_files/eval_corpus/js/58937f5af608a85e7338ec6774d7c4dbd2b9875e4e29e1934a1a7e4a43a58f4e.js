
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8ClampedArray(Uint8ClampedArray, Uint8ClampedArray, Uint8ClampedArray);
FuzzerInjectionPoint(2);
const v4 = new Set(v1);
FuzzerInjectionPoint(3);
function f5() {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        const v6 = %WasmStruct();
FuzzerInjectionPoint(6);
        v4.__proto__;
FuzzerInjectionPoint(7);
        v1[1073741824] *= 1073741824;
FuzzerInjectionPoint(8);
    } catch(e8) {
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    let [v9] = v4;
FuzzerInjectionPoint(11);
    return f5;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
const v10 = f5();
FuzzerInjectionPoint(14);
f5();
FuzzerInjectionPoint(15);
const v12 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(16);
function f13(a14, a15) {
FuzzerInjectionPoint(17);
    %OptimizeFunctionOnNextCall(v10);
FuzzerInjectionPoint(18);
    v10();
FuzzerInjectionPoint(19);
    return 1073741824;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
v12.toString = f13;
FuzzerInjectionPoint(22);
class C17 extends Set {

    [v12] = v12;

}