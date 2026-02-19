
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new ArrayBuffer();
FuzzerInjectionPoint(2);
const v3 = new DataView(v1);
FuzzerInjectionPoint(3);
function f4(a5) {
FuzzerInjectionPoint(4);
    try {
FuzzerInjectionPoint(5);
        const v7 = [ArrayBuffer,ArrayBuffer,ArrayBuffer,ArrayBuffer];
FuzzerInjectionPoint(6);
        Reflect.apply(v3.getFloat64, v3, v7);
FuzzerInjectionPoint(7);
    } catch(e10) {
FuzzerInjectionPoint(8);
        e10.stack;
FuzzerInjectionPoint(9);
    }
FuzzerInjectionPoint(10);
    return DataView;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4.call(DataView, v1, f4, v3, ArrayBuffer);
FuzzerInjectionPoint(13);