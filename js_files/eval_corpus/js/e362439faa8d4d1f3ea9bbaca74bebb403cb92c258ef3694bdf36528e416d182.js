
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5,1073741823,517884622,7,-10,1024,16,1];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    v0.length = 28;
FuzzerInjectionPoint(4);
    const v10 = new SharedArrayBuffer(153, { maxByteLength: 153 });
FuzzerInjectionPoint(5);
    const v12 = new Uint32Array(v10);
FuzzerInjectionPoint(6);
    v12.set(v0);
FuzzerInjectionPoint(7);
    return a4;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
eval[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(10);
"" == eval;
FuzzerInjectionPoint(11);