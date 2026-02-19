
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int8Array(1024);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    const v4 = [536870912,4];
FuzzerInjectionPoint(4);
    const v5 = v4[1];
FuzzerInjectionPoint(5);
    v4.length = 1024;
FuzzerInjectionPoint(6);
    v5[Symbol.asyncDispose];
FuzzerInjectionPoint(7);
    return v5;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v2.reduceRight(f3);
FuzzerInjectionPoint(10);