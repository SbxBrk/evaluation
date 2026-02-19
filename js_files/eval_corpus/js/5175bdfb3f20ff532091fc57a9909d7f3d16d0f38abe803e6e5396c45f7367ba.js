
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [863.354076508471,9.673609347166867,446705.4891347098,3.452870789000551,1.5203582817789402e+308,-1000000000.0];
FuzzerInjectionPoint(2);
function F1(a3, a4, a5) {
FuzzerInjectionPoint(3);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(4);
    const v11 = new SharedArrayBuffer(257, { maxByteLength: 65536 });
FuzzerInjectionPoint(5);
    const v13 = new Float64Array(v11);
FuzzerInjectionPoint(6);
    const v14 = new Uint32Array(v11);
FuzzerInjectionPoint(7);
    v14.set(v0);
FuzzerInjectionPoint(8);
    v14.set(v13);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F1();
FuzzerInjectionPoint(11);