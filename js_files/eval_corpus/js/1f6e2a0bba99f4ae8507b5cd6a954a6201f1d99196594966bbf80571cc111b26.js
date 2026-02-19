
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return Date;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint32Array[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(5);
const v7 = {};
FuzzerInjectionPoint(6);
v7.length = Uint32Array;
FuzzerInjectionPoint(7);
const v8 = /(aJ[^123])/vgy;
FuzzerInjectionPoint(8);
v8.parameters = v7;
FuzzerInjectionPoint(9);
let v9 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(10);
function f10(a11, a12, a13) {
FuzzerInjectionPoint(11);
    const v14 = a13.constructor;
FuzzerInjectionPoint(12);
    try { new v14(v8); } catch (e) {}
FuzzerInjectionPoint(13);
    return f1;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f10(f10, f10, v9);
FuzzerInjectionPoint(16);