
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint8Array(Uint8Array);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    function f3(a4) {
FuzzerInjectionPoint(4);
        return v1;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    f3[Symbol.species] = f3;
FuzzerInjectionPoint(7);
    return f3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
function f7(a8) {
FuzzerInjectionPoint(10);
    return f7;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(v1, "constructor", { enumerable: true, get: f2, set: f7 });
FuzzerInjectionPoint(13);
v1.slice();
FuzzerInjectionPoint(14);