
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3) {
FuzzerInjectionPoint(2);
    return 2147483649;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint32Array[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(5);
const v6 = {};
FuzzerInjectionPoint(6);
v6.length = Uint32Array;
FuzzerInjectionPoint(7);
const v7 = /(aJ[^123])/vgy;
FuzzerInjectionPoint(8);
v7.parameters = v6;
FuzzerInjectionPoint(9);
let v8 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(10);
function f9(a10, a11, a12) {
FuzzerInjectionPoint(11);
    const v13 = a12.constructor;
FuzzerInjectionPoint(12);
    try { new v13(v7); } catch (e) {}
FuzzerInjectionPoint(13);
    return v7;
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);
f9(f9, f9, v8);
FuzzerInjectionPoint(16);