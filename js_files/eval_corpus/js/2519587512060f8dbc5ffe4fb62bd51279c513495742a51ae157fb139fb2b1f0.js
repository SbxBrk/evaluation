
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return -4096;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
function f4(a5) {
FuzzerInjectionPoint(8);
    return Int32Array;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
Object.defineProperty(Int32Array, "toString", { enumerable: true, get: f2, set: f4 });
FuzzerInjectionPoint(11);
const v7 = new Int32Array();
FuzzerInjectionPoint(12);
v7[Int32Array] >>>= 3975;
FuzzerInjectionPoint(13);