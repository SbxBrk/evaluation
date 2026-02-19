
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5,1073741823,517884622,7,-10,1024,16,1];
FuzzerInjectionPoint(2);
function f3(a4) {
FuzzerInjectionPoint(3);
    const v9 = new SharedArrayBuffer(153, { maxByteLength: 153 });
FuzzerInjectionPoint(4);
    const v11 = new Uint32Array(v9);
FuzzerInjectionPoint(5);
    v11.set(v0);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
eval[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(8);
"" == eval;
FuzzerInjectionPoint(9);