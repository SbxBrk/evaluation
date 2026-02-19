
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4) {
FuzzerInjectionPoint(2);
    gc({ execution: "async", type: "minor" });
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
Float64Array[Symbol.toPrimitive] = f3;
FuzzerInjectionPoint(5);
class C12 {

    [Float64Array] = C12;

}
FuzzerInjectionPoint(8);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(9);
    const v14 = new Float64Array(512);
FuzzerInjectionPoint(10);
    for (const v17 in v14) {
FuzzerInjectionPoint(11);
        Array(1820);
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
}