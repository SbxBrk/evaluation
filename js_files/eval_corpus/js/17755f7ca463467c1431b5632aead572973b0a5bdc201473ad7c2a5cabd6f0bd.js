
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 extends Int8Array {

}
FuzzerInjectionPoint(3);
for (let v3 = 0; v3 < 5; v3++) {
FuzzerInjectionPoint(4);
    for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(5);
        gc({});
FuzzerInjectionPoint(6);
        const v8 = new Int32Array();
FuzzerInjectionPoint(7);
        function f9(a10, a11) {
FuzzerInjectionPoint(8);
            const v12 = { ...v8 };
FuzzerInjectionPoint(9);
        }
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
}