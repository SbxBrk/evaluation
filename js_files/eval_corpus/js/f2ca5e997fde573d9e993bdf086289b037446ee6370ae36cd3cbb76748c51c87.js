
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 255;
FuzzerInjectionPoint(2);
v0++;
FuzzerInjectionPoint(3);
const v3 = new Int8Array(v0);
FuzzerInjectionPoint(4);
function F4(a6, a7) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    const v12 = new SharedArrayBuffer(1205, { maxByteLength: 389533262 });
FuzzerInjectionPoint(7);
    const v13 = new Int8Array(v12);
FuzzerInjectionPoint(8);
    v13.set(v3);
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
new F4();
FuzzerInjectionPoint(11);