
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(4);
    class C11 extends C0 {

        [C0];

    }
FuzzerInjectionPoint(7);
    const v14 = new Uint32Array(3127);
FuzzerInjectionPoint(8);
    function f16() {
FuzzerInjectionPoint(9);
        return v14;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    [BigInt64Array,f16,...BigInt64Array] = f16();
FuzzerInjectionPoint(12);
}