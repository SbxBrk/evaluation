
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5, a6) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    function f7(a8, a9) {
FuzzerInjectionPoint(4);
        const v12 = new SharedArrayBuffer(1000, { maxByteLength: 1024 });
FuzzerInjectionPoint(5);
        const v14 = new Float64Array(v12);
FuzzerInjectionPoint(6);
        v14[54] = v14;
FuzzerInjectionPoint(7);
        new Uint8Array(v14);
FuzzerInjectionPoint(8);
        return a6;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    a5.constructor = f7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v17 = new F3("-5");
FuzzerInjectionPoint(13);
const t12 = v17.constructor;
FuzzerInjectionPoint(14);
new t12(v17);
FuzzerInjectionPoint(15);
const t14 = v17.constructor;
FuzzerInjectionPoint(16);
t14();
FuzzerInjectionPoint(17);