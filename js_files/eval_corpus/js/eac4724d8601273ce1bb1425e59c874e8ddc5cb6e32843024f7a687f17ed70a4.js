
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1) {
FuzzerInjectionPoint(2);
    const v3 = {};
FuzzerInjectionPoint(3);
    function f4(a5, a6) {
FuzzerInjectionPoint(4);
        return a6;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    v3.set = f4;
FuzzerInjectionPoint(7);
    const v8 = new Proxy(Int16Array, v3);
FuzzerInjectionPoint(8);
    v8.BYTES_PER_ELEMENT = v8;
FuzzerInjectionPoint(9);
    return f0;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
try { f0(); } catch (e) {}
FuzzerInjectionPoint(12);