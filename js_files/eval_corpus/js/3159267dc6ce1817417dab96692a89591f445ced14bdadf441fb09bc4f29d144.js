
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
new Int16Array();
FuzzerInjectionPoint(2);
512 + 512;
FuzzerInjectionPoint(3);
512 - 512;
FuzzerInjectionPoint(4);
new Float32Array();
FuzzerInjectionPoint(5);
let v10 = {};
FuzzerInjectionPoint(6);
function f12() {
FuzzerInjectionPoint(7);
    const v15 = new Float64Array(504);
FuzzerInjectionPoint(8);
    const v16 = v15[188];
FuzzerInjectionPoint(9);
    v16 * v16;
FuzzerInjectionPoint(10);
    let v19 = undefined;
FuzzerInjectionPoint(11);
    v10.f = v10;
FuzzerInjectionPoint(12);
    Symbol ?? Symbol;
FuzzerInjectionPoint(13);
    const v21 = v10.isPrototypeOf();
FuzzerInjectionPoint(14);
    v21 && v21;
FuzzerInjectionPoint(15);
    v10--;
FuzzerInjectionPoint(16);
    v19 = v16;
FuzzerInjectionPoint(17);
    return v16;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
let v24 = f12();
FuzzerInjectionPoint(20);
v24--;
FuzzerInjectionPoint(21);
%PrepareFunctionForOptimization(f12);
FuzzerInjectionPoint(22);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(23);
f12();
FuzzerInjectionPoint(24);