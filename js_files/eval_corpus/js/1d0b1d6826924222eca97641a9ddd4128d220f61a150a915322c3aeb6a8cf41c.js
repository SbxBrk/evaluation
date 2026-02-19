
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = new Int16Array(4973);
FuzzerInjectionPoint(2);
function f3() {
FuzzerInjectionPoint(3);
    return f3;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
this.WebAssembly.instantiate(v2).then(f3, f3);
FuzzerInjectionPoint(6);