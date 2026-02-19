
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = String.fromCodePoint(65536);
FuzzerInjectionPoint(2);
try {
FuzzerInjectionPoint(3);
    eval(v2);
FuzzerInjectionPoint(4);
} catch(e6) {
FuzzerInjectionPoint(5);
    function f7() {
FuzzerInjectionPoint(6);
        function f8(a9, a10) {
FuzzerInjectionPoint(7);
            return -873480.3848567263;
FuzzerInjectionPoint(8);
        }
FuzzerInjectionPoint(9);
        return f8;
FuzzerInjectionPoint(10);
    }
FuzzerInjectionPoint(11);
    Object.defineProperty(e6, "toString", { configurable: true, get: f7 });
FuzzerInjectionPoint(12);
    e6.name = e6;
FuzzerInjectionPoint(13);
    Date.parse(e6.stack);
FuzzerInjectionPoint(14);
}
FuzzerInjectionPoint(15);