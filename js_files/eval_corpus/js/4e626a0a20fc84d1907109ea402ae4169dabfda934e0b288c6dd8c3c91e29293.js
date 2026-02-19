
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v6 = new Int16Array(4973);
FuzzerInjectionPoint(3);
    function f7() {
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    this.WebAssembly.instantiate(v6).then(f7, f7);
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
f0();
FuzzerInjectionPoint(8);
f0();
FuzzerInjectionPoint(9);