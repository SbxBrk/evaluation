
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    return 1;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Uint32Array.toString = f2;
FuzzerInjectionPoint(5);
const v3 = {};
FuzzerInjectionPoint(6);
v3.length = Uint32Array;
FuzzerInjectionPoint(7);
const v4 = /(aJ[^123])/vgy;
FuzzerInjectionPoint(8);
v4.parameters = v3;
FuzzerInjectionPoint(9);
let v5 = new WebAssembly.Tag({parameters: []});
FuzzerInjectionPoint(10);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(11);
    const v10 = a9.constructor;
FuzzerInjectionPoint(12);
    let v11;
FuzzerInjectionPoint(13);
    try { v11 = new v10(v4); } catch (e) {}
FuzzerInjectionPoint(14);
    return v11;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f6(f6, f6, v5);
FuzzerInjectionPoint(17);