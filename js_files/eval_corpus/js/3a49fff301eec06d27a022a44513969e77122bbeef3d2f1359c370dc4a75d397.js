
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Int8Array(1024);
FuzzerInjectionPoint(2);
function f5() {
FuzzerInjectionPoint(3);
    const v6 = [536870912,4];
FuzzerInjectionPoint(4);
    new Uint8ClampedArray(129);
FuzzerInjectionPoint(5);
    const v11 = Array();
FuzzerInjectionPoint(6);
    const v14 = {

        arguments: v11,

        set e(a13) {
FuzzerInjectionPoint(9);
        },

    };
FuzzerInjectionPoint(11);
    v6.length = 1024;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
v4.reduceRight(f5);