
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    function f3() {
FuzzerInjectionPoint(3);
        return 257;
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    return f3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(Int16Array, "valueOf", { enumerable: true, get: f2 });
FuzzerInjectionPoint(8);
const v5 = new Int16Array(257);
FuzzerInjectionPoint(9);
v5.fill(Int16Array);
FuzzerInjectionPoint(10);